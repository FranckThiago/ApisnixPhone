import { TeamDock } from '../../team/TeamDock';
import { WaitingCallCard } from './WaitingCallCard';
import { AlarmClock, BookUser, Delete, Grid3x3, Mail, MapPin, Mic, MicOff, Pause, Phone, PhoneForwarded, PhoneIncoming, PhoneOff, Play, RotateCcw, StickyNote, UserPlus, Users, UserX, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useApp, useData, usePhone } from '../../app/AppContext';
import { useNow } from '../../app/clock';
import { Avatar } from '../../components/Avatar';
import { AudioOutputMenu } from '../settings/AudioOutput';
import { CallbackScheduler } from '../callbacks/CallbackScheduler';
import { formatDue, groupCallbacks, callbackAlert } from '../../domain/callbacks';
import { ClientTime } from '../../components/ClientTime';
import { Flag } from '../../components/Flag';
import { Kbd } from '../../components/Kbd';
import { VolumeMark } from '../../components/VolumeMark';
import { CallScriptCard } from './CallScriptCard';
import { formatDuration } from '../../domain/format';
import { countryLabel, describeNumber, filterDialCharacters, parseDialInput } from '../../domain/numbers';
import { callbackTags, chooseTag, MAX_VOLUME, outcomeLabel, tagLabel, volumeTone } from '../../domain/types';
import { useI18n, type MessageKey } from '../../i18n';
import { findContact, searchContacts } from '../../storage/DataStore';
import { useDirectoryEntry } from '../../directory/client';
import { keypadTone } from '../../telephony/audio';
import type { CallSnapshot, ConnectionState } from '../../telephony/types';
import { noteFeature } from '../../telephony/usageCounter';

const KEYS: Array<[string, string]> = [
  ['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'],
  ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'], ['*', ''], ['0', '+'], ['#', ''],
];

const CONNECTION: Record<ConnectionState, [MessageKey, 'ok' | 'wait' | 'bad']> = {
  ready: ['connection.ready', 'ok'], connecting: ['connection.connecting', 'wait'], registering: ['connection.registering', 'wait'],
  reconnecting: ['connection.reconnecting', 'wait'], offline: ['connection.offline', 'bad'], 'auth-error': ['connection.authError', 'bad'],
  'network-error': ['connection.networkError', 'bad'], 'other-tab-active': ['connection.otherTab', 'bad'],
  blocked: ['connection.blocked', 'bad'],
};

export function ConnectionPill() {
  const { connection, demo, lineTaken } = usePhone();
  const { t } = useI18n();
  const [label, tone] = CONNECTION[connection];
  if (lineTaken) return <span className="pill pill-bad"><i aria-hidden="true" />{t('connection.takenElsewhere')}</span>;
  return <span className={`pill pill-${tone}`}><i aria-hidden="true" />{t(demo && connection === 'ready' ? 'connection.demoReady' : label)}</span>;
}

function Keypad({ onKey, compact = false }: { onKey(key: string): void; compact?: boolean }) {
  const { preferences } = useData();
  const { t } = useI18n();
  const hold = useRef<ReturnType<typeof setTimeout> | null>(null);
  const held = useRef(false);
  const beep = (digit: string) => { if (preferences.keypadTones) keypadTone(digit, preferences.volume / 100); };
  return (
    <div className={'keypad' + (compact ? ' keypad-compact' : '')} role="group" aria-label={t('keypad.label')}>
      {KEYS.map(([digit, letters]) => (
        <button key={digit} type="button" className={digit === '*' || digit === '#' ? 'key key-sym' : 'key'} aria-label={digit === '0' ? t('keypad.zeroHold') : digit}
          onPointerDown={() => {
            // Heard as soon as the key goes down, like a real phone.
            beep(digit);
            held.current = false;
            // Holding 0 types the international +, as on a phone.
            if (digit === '0' && !compact) hold.current = setTimeout(() => { held.current = true; onKey('+'); }, 550);
          }}
          onPointerUp={() => { if (hold.current) clearTimeout(hold.current); }}
          onPointerLeave={() => { if (hold.current) clearTimeout(hold.current); }}
          onClick={event => {
            // A key pressed from the keyboard (Entrée, Espace) has no pointer: it sounds here.
            if (event.detail === 0) beep(digit);
            if (!held.current) onKey(digit);
          }}>
          <b>{digit}</b><small>{letters}</small>
        </button>
      ))}
    </div>
  );
}

function Dialer() {
  const { dial, lastDial, setDial, placeCall, openContact } = useApp();
  const { connection } = usePhone();
  const { contacts } = useData();
  const { t } = useI18n();
  const field = useRef<HTMLInputElement>(null);
  // Holding the erase key clears the whole number; the click that follows must not erase again.
  const eraseHold = useRef<{ timer?: number; cleared: boolean }>({ cleared: false });
  const stopErase = () => window.clearTimeout(eraseHold.current.timer);
  const input = parseDialInput(dial);
  const info = describeNumber(input.dialTarget);
  const known = input.valid ? findContact(contacts, input.dialTarget) : undefined;
  const suggestions = useMemo(() => (dial.trim().length > 1 && !known ? searchContacts(contacts, dial).slice(0, 3) : []), [dial, contacts, known]);
  // Empty field: the call key first brings the last dialled input back, as typed; pressing it again calls.
  const recall = !dial.trim() && lastDial ? lastDial : '';
  const ready = recall ? true : connection === 'ready' && input.valid;
  const redialLabel = recall ? t('dialer.redial', { number: recall }) : undefined;
  const callOrRecall = () => {
    if (!ready) return;
    if (recall) { noteFeature('bis'); setDial(recall); field.current?.focus(); } else placeCall(dial);
  };

  const press = (key: string) => {
    setDial(filterDialCharacters(dial + key));
    field.current?.focus();
  };

  return (
    <>
      <section className="dock-card dialer" aria-label={t('dialer.label')}>
        <header className="dock-head">
          {/* The menu hides the brand on a phone or tablet: the mark signs the dialer there. */}
          <span className="brand-mark dock-mark only-narrow" aria-hidden="true"><img src="/apisnix-mark.png" alt="" width={30} height={30} /></span>
          <h2>{t('dialer.title')}</h2><ConnectionPill /></header>
        <div className={'dial-field' + (dial && !input.valid ? ' invalid' : '')}>
          <div className="dial-label"><label htmlFor="dial-input">{t('dialer.field')}</label>
            {/* On the label line: the customer's time takes its place below without pushing the keypad down. */}
            {input.valid && <span className="dial-exact" title={t('dialer.exact')}>{input.dialTarget}</span>}</div>
          <div className="dial-row">
            <input id="dial-input" ref={field} value={dial} inputMode="tel" autoComplete="off" spellCheck={false}
              placeholder={t('dialer.placeholder')} aria-describedby="dial-hint"
              onChange={event => setDial(/[a-zA-ZÀ-ÿ]/.test(event.target.value) ? event.target.value.slice(0, 40) : filterDialCharacters(event.target.value))}
              onKeyDown={event => { if (event.key === 'Enter') callOrRecall(); }} />
            {dial && <button type="button" className="dial-erase" aria-label={t('dialer.backspace')} title={t('dialer.backspaceHint')}
              onPointerDown={() => {
                eraseHold.current.cleared = false;
                eraseHold.current.timer = window.setTimeout(() => { eraseHold.current.cleared = true; setDial(''); field.current?.focus(); }, 550);
              }}
              onPointerUp={stopErase} onPointerLeave={stopErase} onPointerCancel={stopErase}
              onClick={() => {
                if (eraseHold.current.cleared) { eraseHold.current.cleared = false; return; }
                setDial(dial.slice(0, -1)); field.current?.focus();
              }}><Delete size={19} strokeWidth={2.2} /></button>}
          </div>
          <p id="dial-hint" className="dial-hint">
            {input.valid ? <><Flag info={info} size={18} /><span>{known ? `${known.name} · ` : ''}{countryLabel(info)}</span><ClientTime number={input.dialTarget} /></>
              : dial && suggestions.length === 0 ? <span>{t('dialer.allowed')}</span>
              : null}
          </p>
        </div>
        <Keypad onKey={press} />
        <button type="button" className="call-button" disabled={!ready} title={redialLabel} aria-label={redialLabel} onClick={callOrRecall}>
          <Phone size={20} /> {t('action.call')} <Kbd>↵</Kbd>
        </button>
        {/* Sous le bouton d'appel : la liste qui apparaît pendant la saisie ne déplace plus le clavier. */}
        {suggestions.length > 0 && (
          <ul className="suggestions" aria-label={t('dialer.suggestions')}>
            {suggestions.map(contact => (
              <li key={contact.id}>
                <button type="button" onClick={() => setDial(contact.numbers[0]?.value ?? '')}>
                  <Avatar name={contact.name} size={30} /><span><b>{contact.name}</b><small>{contact.numbers[0]?.value}</small></span>
                </button>
                <button type="button" className="icon-button" aria-label={t('dialer.openContact', { name: contact.name })} onClick={() => openContact(contact.id)}><UserPlus size={16} /></button>
              </li>
            ))}
          </ul>
        )}
      </section>
      {/* Volume right under the keypad (Franck, 19 December): callbacks and team cards come after it. */}
      <ListeningVolume />
      <DueCallbacks />
    </>
  );
}

/** Shared by idle and in-call views so changing phase never hides the volume: always the card right under the keypad or the call. */
function ListeningVolume() {
  const { store } = useApp();
  const { preferences } = useData();
  const { t } = useI18n();
  return (
    <section className="dock-card audio-card" aria-label={t('nav.audio')}>
      {/* Franck, 19 décembre : plus de casque jaune ; l'icône et le mot « Volume » coupent le son, comme sur l'écran agent. */}
      <span className={'volume tone-' + volumeTone(preferences.volume)}><VolumeMark volume={preferences.volume} onChange={volume => store.setPreferences({ volume })}>
        <span className="volume-mark-text"><b>{t('volume.label')}</b><small>{preferences.volume} %</small></span>
      </VolumeMark></span>
      <label className={'volume tone-' + volumeTone(preferences.volume)}>
        <input type="range" min={0} max={MAX_VOLUME} step={5} value={preferences.volume} aria-label={t('volume.label')}
          onChange={event => store.setPreferences({ volume: Number(event.target.value) })} />
      </label>
    </section>
  );
}

/** The next promises to keep, right under the keypad. */
function DueCallbacks() {
  const { placeCall, setView } = useApp();
  const { callbacks } = useData();
  const { t } = useI18n();
  const now = useNow();
  const groups = groupCallbacks(callbacks, now);
  const next = [...groups.overdue, ...groups.today].slice(0, 2);
  if (!next.length) return null;
  return (
    <section className="dock-card due-card" aria-label={t('due.label')}>
      <header><AlarmClock size={17} aria-hidden="true" /><b>{t('due.title')}</b><button type="button" onClick={() => setView('callbacks')}>{t('due.seeAll')}</button></header>
      <ul>{next.map(callback => (
        <li key={callback.id} className={callback.dueAt <= now ? 'overdue' : ''}>
          <span><b>{callback.name ?? callback.number}</b><small>{callback.dueAt <= now ? t('due.now') : formatDue(callback.dueAt, now)}{callback.note ? ` · ${callback.note}` : ''}</small></span>
          <button type="button" className={'row-call always' + (callbackAlert(callback, now) ? ' urgent urgent-' + callbackAlert(callback, now) : '')} aria-label={t('action.callName', { name: callback.name ?? callback.number })} onClick={() => placeCall(callback.number)}><Phone size={16} /></button>
        </li>))}
      </ul>
    </section>
  );
}

function useSeconds(from: number | undefined, until?: number) {
  const now = useNow();
  return from ? Math.max(0, Math.floor(((until ?? now) - from) / 1000)) : 0;
}

function WrapUp({ call }: { call: CallSnapshot }) {
  const { callTags, phone, store, wrapUpRecordId, placeCall, openContact, notify } = useApp();
  const { calls, contacts } = useData();
  const { t } = useI18n();
  const record = calls.find(item => item.id === wrapUpRecordId);
  const callbackNumber = call.direction === 'inbound' ? call.dialTarget : call.rawInput;
  const contact = findContact(contacts, call.dialTarget);
  const talked = call.answeredAt && call.endedAt ? Math.round((call.endedAt - call.answeredAt) / 1000) : 0;

  const addContact = () => {
    const created = store.saveContact({ name: call.remoteName || call.dialTarget, numbers: [{ label: t('contact.mainLabel'), value: callbackNumber }], favorite: false });
    phone.dismiss();
    openContact(created.id);
    notify(t('contact.createdToast'), 'success');
  };

  return (
    <div className="wrapup">
      {call.failure && <p className="call-failure" role="alert">{call.failure}</p>}
      <p className={`outcome outcome-${call.outcome}`}>{outcomeLabel(call.outcome ?? 'failed')}{talked ? ` · ${formatDuration(talked)}` : ''}</p>
      {record && (
        <>
          <div className="tags" role="group" aria-label={t('wrapup.tags')}>
            {callTags.map(tag => {
              const active = record.tags.includes(tag);
              return <button key={tag} type="button" className={'tag' + (active ? ' active' : '')} aria-pressed={active}
                onClick={() => store.updateCall(record.id, { tags: chooseTag(record.tags, tag) })}>{tagLabel(tag)}</button>;
            })}
          </div>
          <textarea className="note" rows={3} maxLength={500} placeholder={t('wrapup.notePlaceholder')} aria-label={t('wrapup.notePlaceholder')}
            value={record.note ?? ''} onChange={event => store.updateCall(record.id, { note: event.target.value })} />
        </>
      )}
      {/* Scheduling from a call also tags it, so the journal tells the same story. */}
      <CallbackScheduler number={callbackNumber} name={contact?.name ?? call.remoteName} tone="call"
        onScheduled={() => { const tags = record && callbackTags(record.tags); if (record && tags) store.updateCall(record.id, { tags }); }} />
      <div className="wrapup-actions">
        <button type="button" className="ghost-call" onClick={() => { phone.dismiss(); placeCall(callbackNumber); }}><RotateCcw size={16} /> {t('wrapup.callBack')}</button>
        {!contact && <button type="button" className="ghost-call" onClick={addContact}><UserPlus size={16} /> {t('wrapup.add')}</button>}
        <button type="button" className="done" onClick={() => phone.dismiss()}>{t('wrapup.done')}</button>
      </div>
    </div>
  );
}

function CallCard({ call }: { call: CallSnapshot }) {
  const { phone, notify, directory } = useApp();
  const { audioBlocked, switchingCall, consulting, conference } = usePhone();
  const { contacts } = useData();
  const [joining, setJoining] = useState(false);
  const join = async () => {
    setJoining(true);
    try { await phone.completeTransfer?.(); notify(t('consult.done'), 'success'); }
    catch (error) { notify(error instanceof Error ? error.message : t('team.transferFailed'), 'danger'); }
    finally { setJoining(false); }
  };
  const confer = async () => {
    setJoining(true);
    try { await phone.startConference?.(); }
    catch (error) { notify(error instanceof Error ? error.message : t('threeWay.failed'), 'danger'); }
    finally { setJoining(false); }
  };
  const { t } = useI18n();
  const [keypad, setKeypad] = useState(false);
  const info = describeNumber(call.dialTarget, call.direction);
  const contact = findContact(contacts, call.dialTarget);
  // The remote identity is untrusted: React renders it as text, never as markup.
  // APISNIX directory: only without a saved contact, and always flagged as a guess.
  const maybe = useDirectoryEntry(directory, call.dialTarget, !contact);
  const guessed = Boolean(maybe);
  useEffect(() => { if (guessed) noteFeature('annuaire'); }, [guessed]);
  const name = contact?.name ?? maybe?.name ?? call.remoteName;
  const live = call.phase === 'active' || call.phase === 'held';
  // « K » opens and closes the in-call keypad, like the hint on the button says.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (event.key.toLowerCase() !== 'k' || event.metaKey || event.ctrlKey || event.altKey || target?.closest('input, textarea, select, dialog')) return;
      if (call.phase === 'active') setKeypad(open => !open);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [call.phase]);
  const seconds = useSeconds(call.answeredAt, call.endedAt);
  const ringing = call.phase === 'dialing' || call.phase === 'ringing-out' || call.phase === 'ringing-in';
  const status = call.phase === 'dialing' ? t('call.dialing') : call.phase === 'ringing-out' ? t('call.ringingOut')
    : call.phase === 'ringing-in' ? t('call.ringingIn') : call.phase === 'held' ? t('call.held') : call.phase === 'ended' ? t('call.ended') : formatDuration(seconds);

  return (
    <section className={`dock-card call-card phase-${call.phase}`} aria-label={t('call.label')}>
      <header className="call-top">
        <span className="call-direction">{call.direction === 'inbound' ? <PhoneIncoming size={14} /> : <Phone size={14} />}{t(call.direction === 'inbound' ? 'call.inbound' : 'call.outbound')}</span>
        <span className="call-top-actions">
          {call.muted && call.phase !== 'ended' && <span className="chip-warning"><MicOff size={13} /> {t('call.muted')}</span>}
          {live && call.phase !== 'ended' && <AudioOutputMenu />}
        </span>
      </header>
      <div className={'call-identity' + (ringing ? ' ringing' : '')}>
        <Avatar name={name} size={84} ring />
        {maybe && <span className="chip-maybe" title={t('directory.hint')}>{t('directory.maybe')}</span>}
        <h2 className={maybe ? 'with-maybe' : undefined}>{name ?? info.display}</h2>
        <p className="call-number"><Flag info={info} size={18} />{name ? info.display : countryLabel(info)}{call.phase !== 'ended' && <ClientTime number={call.dialTarget} direction={call.direction} />}</p>
        {maybe && (maybe.address || maybe.email) && (
          // One readable card instead of a run-on line (Franck, 19 December 2026): street, then postcode and city, then e-mail.
          <div className="call-maybe" aria-label={t('directory.card')}>
            {maybe.address && <p><MapPin size={15} aria-hidden="true" /><span>{maybe.street && <b>{maybe.street}</b>}{maybe.place && <span>{maybe.place}</span>}</span></p>}
            {maybe.email && <p><Mail size={15} aria-hidden="true" /><span className="call-maybe-mail">{maybe.email}</span></p>}
            <small><BookUser size={12} aria-hidden="true" /> {t('directory.source')}</small>
          </div>
        )}
        <p className="call-status" role="status" aria-live="polite">{status}</p>
        {audioBlocked && live && <button type="button" className="done" onClick={() => phone.resumeAudio()}>{t('call.enableSound')}</button>}
        {call.dtmf && <p className="dtmf" aria-label={t('call.dtmf')}>{call.dtmf}</p>}
      </div>

      {call.phase === 'ended' ? <WrapUp call={call} />
        : call.phase === 'ringing-in' ? (
          <div className="incoming-actions">
            <button type="button" className="round decline" onClick={() => switchingCall ? phone.hangup() : phone.decline()}><PhoneOff size={24} /><span>{t(switchingCall ? 'action.cancel' : 'call.decline')}</span></button>
            <button type="button" className="round accept" disabled={switchingCall} onClick={() => phone.answer()}><Phone size={24} /><span>{t('call.accept')}</span></button>
          </div>
        ) : (
          <>
            {keypad && live && !switchingCall ? (
              <div className="dtmf-pad"><Keypad compact onKey={key => phone.sendDtmf(key)} />
                <button type="button" className="ghost-call" onClick={() => setKeypad(false)}><X size={15} /> {t('call.hideKeypad')}</button></div>
            ) : (
              <div className="call-controls">
                <button type="button" className={'control' + (call.muted ? ' on' : '')} disabled={!live || switchingCall} aria-pressed={call.muted} onClick={() => phone.setMuted(!call.muted)}>
                  {call.muted ? <MicOff size={21} /> : <Mic size={21} />}<span>{t(call.muted ? 'call.unmute' : 'call.mute')}</span><Kbd>M</Kbd></button>
                <button type="button" className={'control' + (call.phase === 'held' ? ' on' : '')} disabled={!live || call.holdPending || switchingCall || conference} aria-pressed={call.phase === 'held'}
                  onClick={() => phone.setHeld(call.phase !== 'held')}>
                  {call.phase === 'held' ? <Play size={21} /> : <Pause size={21} />}<span>{t(call.holdPending ? 'call.wait' : call.phase === 'held' ? 'call.resume' : 'call.hold')}</span><Kbd>H</Kbd></button>
                <button type="button" className="control" disabled={call.phase !== 'active' || switchingCall} onClick={() => setKeypad(true)}><Grid3x3 size={21} /><span>{t('call.keypad')}</span><Kbd>K</Kbd></button>
              </div>
            )}
            {consulting ? (
              <div className="consult-actions" role="group" aria-label={t('consult.title')}>
                <p className="consult-title">{conference ? <Users size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />} {t(conference ? 'threeWay.title' : 'consult.title')}</p>
                {!conference && <button type="button" className="consult-join alt" disabled={call.phase !== 'active' || joining || switchingCall} title={t('consult.completeHint')}
                  onClick={() => { void confer(); }}><Users size={19} />{t('threeWay.start')}</button>}
                <button type="button" className="consult-join" disabled={call.phase !== 'active' || joining || switchingCall} title={t('consult.completeHint')}
                  onClick={() => { void join(); }}><PhoneForwarded size={19} />{t(joining ? 'team.transferring' : conference ? 'threeWay.leave' : 'consult.complete')}</button>
                <div className="consult-ends">
                  <button type="button" className="ghost-call" disabled={joining} onClick={() => phone.hangupSecond?.()}><UserX size={16} /> {t('consult.hangupSecond')}</button>
                  <button type="button" className="ghost-call danger" disabled={joining} onClick={() => phone.hangupAll?.()}><PhoneOff size={16} /> {t('consult.hangupAll')}</button>
                </div>
              </div>
            ) : <button type="button" className="hangup" onClick={() => phone.hangup()}><PhoneOff size={22} />{t(live ? 'call.hangUp' : 'action.cancel')}</button>}
          </>
        )}
    </section>
  );
}

function OtherCall() {
  const { phone } = useApp();
  const { otherCall, otherCalls, switchingCall, conference } = usePhone();
  return <WaitingCallCard calls={otherCalls ?? (otherCall ? [otherCall] : [])} switchingCall={switchingCall} conference={conference}
    onAnswer={id => phone.answerWaiting?.(id)} onDecline={id => phone.declineWaiting?.(id)} onSwitch={id => phone.switchCall?.(id)} />;
}

export function PhoneDock() {
  const { call } = usePhone();
  const { t } = useI18n();
  return <aside className="dock" aria-label={t('dock.label')}><OtherCall />{call ? <><CallCard key={call.id} call={call} /><ListeningVolume /></> : <Dialer />}
    {call && (call.phase === 'active' || call.phase === 'held') && <CallScriptCard key={'script:' + call.id} />}
    <TeamDock key={call ? 'team:' + call.id : 'team'} />
    {call && call.phase !== 'ended' && <p className="dock-note"><StickyNote size={14} /> {t('dock.note')}</p>}</aside>;
}
