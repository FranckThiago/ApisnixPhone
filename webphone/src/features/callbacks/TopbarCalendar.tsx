import { noteFeature } from '../../telephony/usageCounter';
import { newYearToWish } from '../../app/noel';
import { CalendarDays, ChevronLeft, ChevronRight, Clock3, Pencil, Plus, Trash2, X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { useApp, useData } from '../../app/AppContext';
import { useNow } from '../../app/clock';
import { calendarGrid, callbacksByDay, toLocalInput } from '../../domain/callbacks';
import { formatDay, formatTime } from '../../domain/format';
import type { Callback } from '../../domain/types';
import { dateFormat, useI18n } from '../../i18n';
import { CallbackForm } from './CallbackForm';

/** Asked by the « Nouveau rappel » button of the Callbacks page: opens the calendar on its new-callback form. */
export const NEW_CALLBACK_EVENT = 'apisnix:new-callback';

/** What the panel edits: nothing, a new callback, or an existing one. */
type Editing = null | 'new' | Callback;

/** Date and time of the device in the top bar, as in the agent screen; a click opens the month and its callbacks. */
export function TopbarCalendar() {
  const { t } = useI18n();
  const now = useNow();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Editing>(null);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    const create = () => { setEditing('new'); setOpen(true); };
    window.addEventListener(NEW_CALLBACK_EVENT, create);
    return () => window.removeEventListener(NEW_CALLBACK_EVENT, create);
  }, []);

  useEffect(() => {
    if (!open) return;
    // Nothing typed is lost to a stray click, and Escape leaves the form before the calendar.
    const outside = (event: PointerEvent) => { if (!editing && !root.current?.contains(event.target as Node)) setOpen(false); };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (editing) return setEditing(null);
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape); };
  }, [open, editing]);

  const fullDate = dateFormat({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(now);
  // Franck, 21 December 2026: from 28 December the greeting replaces the date, which stays in the tooltip.
  const year = newYearToWish(new Date(now)), wish = year === null ? null : `🎉 ${t('calendar.newYear', { year })}`;
  return (
    <div className="topbar-date" ref={root}>
      {/* The label leaves the ticking time out, so a screen reader is not interrupted every second. */}
      <button type="button" ref={trigger} className="topbar-clock" aria-expanded={open} aria-controls={open ? panelId : undefined}
        aria-label={t('calendar.open', { date: fullDate })} title={t('calendar.open', { date: fullDate })} onClick={() => { setEditing(null); setOpen(!open); }}>
        <CalendarDays size={17} aria-hidden="true" />
        <span className="clock-long">{wish ?? fullDate} · {dateFormat({ hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(now)}</span>
        <span className="clock-short">{wish ?? dateFormat({ weekday: 'short', day: 'numeric', month: 'short' }).format(now)} · {formatTime(now)}</span>
      </button>
      {open && <CalendarPanel id={panelId} now={now} editing={editing} setEditing={setEditing} onClose={() => { setEditing(null); setOpen(false); }} />}
    </div>
  );
}

function CalendarPanel({ id, now, editing, setEditing, onClose }: { id: string; now: number; editing: Editing; setEditing(next: Editing): void; onClose(): void }) {
  const { t } = useI18n();
  const { callbacks } = useData();
  const { setView, store } = useApp();
  useEffect(() => { noteFeature('agenda'); }, []);
  const today = toLocalInput(now).slice(0, 10);
  const [selected, setSelected] = useState(today);
  const [month, setMonth] = useState(today.slice(0, 7));
  const byDay = callbacksByDay(callbacks);
  const monthStart = new Date(`${month}-01T12:00`);
  const changeMonth = (offset: number) => setMonth(toLocalInput(new Date(monthStart.getFullYear(), monthStart.getMonth() + offset, 1, 12).getTime()).slice(0, 7));
  const list = byDay.get(selected) ?? [];

  return (
    <section id={id} className="calendar-panel" role="dialog" aria-label={t('calendar.title')}>
      {editing ? (
        <CallbackForm key={editing === 'new' ? 'new' : editing.id} day={selected} callback={editing === 'new' ? undefined : editing}
          onCancel={() => setEditing(null)} onSavedGroup={() => { setView('callbacks'); onClose(); }} onSaved={day => { setEditing(null); setSelected(day); setMonth(day.slice(0, 7)); }} />
      ) : (<>
      <header className="calendar-head">
        <div><small>{t('calendar.eyebrow')}</small><h2 aria-live="polite">{dateFormat({ month: 'long', year: 'numeric' }).format(monthStart)}</h2></div>
        <button type="button" className="calendar-square calendar-close" aria-label={t('action.close')} title={t('action.close')} onClick={onClose}><X size={17} /></button>
      </header>
      <div className="calendar-nav">
        <button type="button" className="calendar-square" aria-label={t('scheduler.previousMonth')} title={t('scheduler.previousMonth')} onClick={() => changeMonth(-1)}><ChevronLeft size={18} /></button>
        <button type="button" className="calendar-today" onClick={() => { setSelected(today); setMonth(today.slice(0, 7)); }}>{t('day.today')}</button>
        <button type="button" className="calendar-square" aria-label={t('scheduler.nextMonth')} title={t('scheduler.nextMonth')} onClick={() => changeMonth(1)}><ChevronRight size={18} /></button>
      </div>
      <div className="calendar-grid">
        {Array.from({ length: 7 }, (_, day) => <span key={day} className="calendar-weekday" aria-hidden="true">{dateFormat({ weekday: 'short' }).format(new Date(2026, 0, 5 + day)).replace('.', '')}</span>)}
        {calendarGrid(month).map(day => {
          const due = byDay.get(day) ?? [];
          const label = dateFormat({ dateStyle: 'full' }).format(new Date(`${day}T12:00`));
          return <button key={day} type="button" aria-pressed={day === selected} aria-current={day === today ? 'date' : undefined}
            className={[day.slice(0, 7) === month ? '' : 'outside', due.some(callback => callback.dueAt <= now) ? 'has-late' : due.length ? 'has-due' : ''].join(' ').trim() || undefined}
            aria-label={due.length ? `${label} — ${t('calendar.count', { count: due.length })}` : label}
            onClick={() => { setSelected(day); setMonth(day.slice(0, 7)); }}>{Number(day.slice(8))}</button>;
        })}
      </div>
      <div className="calendar-list">
        <p className="calendar-day">{formatDay(new Date(`${selected}T12:00`).getTime(), now)}</p>
        {list.length === 0 ? <p className="calendar-empty">{t('calendar.empty')}</p> : (
          <ul>{list.map(callback => (
            <li key={callback.id} className={callback.dueAt <= now ? 'late' : ''}>
              <span className="calendar-time"><Clock3 size={14} aria-hidden="true" />{formatTime(callback.dueAt)}</span>
              <span><b>{callback.name ?? callback.number}</b>{callback.name && <small>{callback.number}</small>}{callback.note && <small>{callback.note}</small>}</span>
              <span className="calendar-actions">
                <button type="button" className="icon-button" aria-label={t('calendar.edit')} title={t('calendar.edit')} onClick={() => setEditing(callback)}><Pencil size={15} /></button>
                <button type="button" className="icon-button danger" aria-label={t('callbacks.delete')} title={t('callbacks.delete')} onClick={() => store.removeCallback(callback.id)}><Trash2 size={15} /></button>
              </span>
            </li>
          ))}</ul>
        )}
        {selected >= today && <button type="button" className="calendar-new" onClick={() => setEditing('new')}><Plus size={16} /> {t('calendar.new')}</button>}
        <button type="button" className="ghost" onClick={() => { setView('callbacks'); onClose(); }}>{t('calendar.all')}</button>
      </div>
      </>)}
    </section>
  );
}
