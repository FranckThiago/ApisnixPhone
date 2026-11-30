import { Check } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useApp, useData } from '../../app/AppContext';
import { useNow } from '../../app/clock';
import { formatDue, parseCallbackMoment, toLocalInput } from '../../domain/callbacks';
import { filterDialCharacters, parseDialInput } from '../../domain/numbers';
import type { Callback } from '../../domain/types';
import { useI18n } from '../../i18n';
import { findContact } from '../../storage/DataStore';
import { useTeam } from '../../team/context';
import { useTeamAction } from '../../team/useTeamAction';

/** A callback the agent writes by hand from the calendar: number, name, moment and note. Also edits a personal one. */
export function CallbackForm({ day, callback, onSaved, onSavedGroup, onCancel }: { day: string; callback?: Callback; onSaved(day: string): void; onSavedGroup(): void; onCancel(): void }) {
  const { t } = useI18n();
  const { store, notify } = useApp();
  const { contacts } = useData();
  const { workspace, request } = useTeam();
  const { busy, run } = useTeamAction();
  const now = useNow();
  const today = toLocalInput(now).slice(0, 10);
  // A group callback is written on the server; an existing personal one stays personal.
  const groupOn = !callback && Boolean(workspace?.policy.shared_enabled) && workspace?.policy.features?.callbacks !== false;
  const [scope, setScope] = useState<'personal' | 'group'>('personal');
  // Stable until saved: a retried request cannot create the same group callback twice.
  const [requestId] = useState(() => crypto.randomUUID());
  const [date, setDate] = useState(callback ? toLocalInput(callback.dueAt).slice(0, 10) : day);
  const [time, setTime] = useState(() => callback ? toLocalInput(callback.dueAt).slice(11) : day === today ? toLocalInput(now + 15 * 60_000).slice(11) : '09:00');
  const [number, setNumber] = useState(callback?.number ?? '');
  const [name, setName] = useState(callback?.name ?? '');
  const [note, setNote] = useState(callback?.note ?? '');
  const [tried, setTried] = useState(false);
  const input = parseDialInput(number);
  const dueAt = parseCallbackMoment(date, time);
  // Correcting the note of a late callback must not force a new moment.
  const kept = callback !== undefined && toLocalInput(callback.dueAt) === `${date}T${time}`;
  const future = kept || Number.isFinite(dueAt) && dueAt > now;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setTried(true);
    if (!input.valid || !future) return;
    void run(async () => {
      const moment = kept ? callback.dueAt : dueAt;
      // Recheck the real clock, even after an inactive tab resumes.
      if (!kept && moment <= Date.now()) return notify(t('scheduler.future'), 'danger');
      const details = { number: input.dialTarget, name: name.trim() || findContact(contacts, input.dialTarget)?.name, note: note.trim() || undefined, dueAt: moment };
      const toGroup = scope === 'group' && groupOn;
      if (callback) store.updateCallback(callback.id, details);
      else if (toGroup) await request('/callbacks', { id: requestId, number: details.number, name: details.name ?? '', dueAt: moment, note: details.note ?? '' });
      else store.scheduleCallback(details);
      notify(callback ? t('calendar.updated') : t('scheduler.planned', { when: formatDue(moment, Date.now()).toLowerCase() }), 'success');
      // The calendar holds personal callbacks only: a group one is shown on the Callbacks page.
      if (toGroup) return onSavedGroup();
      onSaved(toLocalInput(moment).slice(0, 10));
    });
  };

  return (
    <form className="calendar-form" onSubmit={submit} noValidate>
      <p className="calendar-day">{t(callback ? 'calendar.edit' : 'calendar.new')}</p>
      {groupOn && <label>{t('team.callbackType')}
        <select value={scope} disabled={busy} onChange={event => setScope(event.target.value === 'group' ? 'group' : 'personal')}>
          <option value="personal">{t('team.personal')}</option><option value="group">{t('team.group')}</option>
        </select></label>}
      <div className="calendar-form-moment">
        <label>{t('calendar.date')}<input type="date" required value={date} min={today} onChange={event => setDate(event.target.value)} /></label>
        <label>{t('calendar.time')}<input type="time" required value={time} onChange={event => setTime(event.target.value)} /></label>
      </div>
      {tried && !future && <p className="calendar-error" role="alert">{t('scheduler.future')}</p>}
      <label>{t('calendar.number')}<input autoFocus inputMode="tel" autoComplete="off" value={number} aria-invalid={tried && !input.valid} onChange={event => setNumber(filterDialCharacters(event.target.value))} /></label>
      {tried && !input.valid && <p className="calendar-error" role="alert">{t('calendar.badNumber')}</p>}
      <label>{t('calendar.name')}<input autoComplete="off" maxLength={120} value={name} onChange={event => setName(event.target.value)} /></label>
      <label>{t('calendar.note')}<textarea rows={2} maxLength={200} value={note} onChange={event => setNote(event.target.value)} /></label>
      <div className="calendar-form-actions">
        <button type="submit" className="primary" disabled={busy}><Check size={16} /> {t('action.save')}</button>
        <button type="button" className="ghost" disabled={busy} onClick={onCancel}>{t('action.cancel')}</button>
      </div>
    </form>
  );
}
