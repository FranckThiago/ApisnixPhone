import { useTeam } from '../../team/context';
import { useTeamAction } from '../../team/useTeamAction';
import { parseDialInput } from '../../domain/numbers';
import { AlarmClock, Check, X } from 'lucide-react';
import { useId, useState } from 'react';
import { useApp } from '../../app/AppContext';
import { useNow } from '../../app/clock';
import { formatDue, parseCallbackMoment, quickOptions, toLocalInput } from '../../domain/callbacks';
import { useI18n } from '../../i18n';

/** Choose a moment, then explicitly save the callback. Compact like « Quand rappeler ? » of the agent screen:
 *  quick choices, one date field, one time field, a note (Franck, 11 December 2026). */
export function CallbackScheduler({ number, name, tone = 'page', onScheduled }: { number: string; name?: string; tone?: 'page' | 'call'; onScheduled?(): void }) {
  const { store, notify } = useApp();
  const { workspace, request } = useTeam();
  const groupOn = Boolean(workspace?.policy.shared_enabled) && workspace?.policy.features?.callbacks !== false;
  const { busy, run } = useTeamAction();
  const [scope, setScope] = useState<'personal' | 'group'>('personal');
  // Stable per save: a retried request cannot create the same group callback twice.
  const [requestId, setRequestId] = useState(() => crypto.randomUUID());
  const { t } = useI18n();
  const now = useNow();
  const summaryId = useId();
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('09:00');
  const [note, setNote] = useState('');
  const today = toLocalInput(now).slice(0, 10);
  const dueAt = parseCallbackMoment(date, time);
  const future = Number.isFinite(dueAt) && dueAt > now;

  const choose = (stamp: number) => {
    const value = toLocalInput(stamp);
    setDate(value.slice(0, 10));
    setTime(value.slice(11));
  };
  const schedule = async (confirmedNow: number) => {
    // Recheck the real clock at confirmation, even after an inactive tab resumes.
    if (!Number.isFinite(dueAt) || dueAt <= confirmedNow) return notify(t('scheduler.future'), 'danger');
    if (scope === 'group' && groupOn) {
      await request('/callbacks', { id: requestId, number: parseDialInput(number).dialTarget, name: name || '', dueAt, note: note.trim() });
    }
    else store.scheduleCallback({ number, name, dueAt, note: note.trim() || undefined });
    setRequestId(crypto.randomUUID());
    notify(t('scheduler.planned', { when: formatDue(dueAt, confirmedNow).toLowerCase() }), 'success');
    setOpen(false);
    setNote('');
    onScheduled?.();
  };

  if (!open) return <button type="button" className={tone === 'call' ? 'ghost-call' : 'ghost'} onClick={() => { choose(Date.now() + 15 * 60_000); setOpen(true); }}><AlarmClock size={16} /> {t('scheduler.open')}</button>;

  return (
    <div className={`scheduler scheduler-${tone}`} role="group" aria-label={t('scheduler.open')}>
      <div className="scheduler-head">
        <p className="scheduler-title"><AlarmClock size={18} /> {t('scheduler.title', { name: name ?? number })}</p>
        <button type="button" className="icon-button danger scheduler-close" aria-label={t('action.close')} title={t('action.close')} onClick={() => setOpen(false)}><X size={18} /></button>
      </div>
      {groupOn && <label>{t('team.callbackType')}
        <select value={scope} disabled={busy} onChange={event => setScope(event.target.value === 'group' ? 'group' : 'personal')}>
          <option value="personal">{t('team.personal')}</option><option value="group">{t('team.group')}</option>
        </select></label>}
      <p className="scheduler-help">{t('scheduler.help')}</p>
      <div className="scheduler-presets" role="group" aria-label={t('scheduler.shortcuts')}>
        {quickOptions(now).map(option => <button key={option.label} type="button" aria-pressed={`${date}T${time}` === toLocalInput(option.at)} onClick={() => choose(option.at)}>{option.label}</button>)}
      </div>
      <div className="scheduler-moment">
        <label>{t('calendar.date')}<input type="date" required value={date} min={today} onChange={event => setDate(event.target.value)} /></label>
        <label>{t('calendar.time')}<input type="time" required value={time} onChange={event => setTime(event.target.value)} /></label>
      </div>
      <label className="scheduler-note-label">{t('scheduler.notePlaceholder')}
        <input value={note} maxLength={200} aria-label={t('scheduler.note')} onChange={event => setNote(event.target.value)} />
      </label>
      <p className="scheduler-error" id={summaryId} aria-live="polite">{future ? '' : t('scheduler.future')}</p>
      <button type="button" className="primary scheduler-confirm" disabled={!future || busy} aria-describedby={summaryId} onClick={() => { void run(() => schedule(Date.now())); }}><Check size={17} /> {t('scheduler.save')}</button>
    </div>
  );
}
