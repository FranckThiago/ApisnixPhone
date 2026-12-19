import { TeamProvider } from '../team/TeamContext';
import { useTeam } from '../team/context';
import { allowedView, screenOn } from '../team/screens';
import '../team/team.css';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { ConnectionAlert } from '../connection/ConnectionAlert';
import { AlarmClock, AudioLines, BookUser, History, LogOut, Moon, ShieldAlert, Phone, PhoneOff, Search, Settings as SettingsIcon, Sun, WifiOff } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { CommandPalette } from '../components/CommandPalette';
import { Kbd } from '../components/Kbd';
import { Toasts } from '../components/Toasts';
import { Avatar } from '../components/Avatar';
import { AnnouncementList } from '../features/announcements/Announcements';
import { useAnnouncements } from '../features/announcements/useAnnouncements';
import { Login } from '../features/auth/Login';
import { ConnectionPill, PhoneDock } from '../features/calls/PhoneDock';
import { Callbacks } from '../features/callbacks/Callbacks';
import { callbackAlerts } from '../domain/callbacks';
import { TopbarCalendar } from '../features/callbacks/TopbarCalendar';
import { Contacts } from '../features/contacts/Contacts';
import { Journal } from '../features/history/Journal';
import { useLineHistory, useRefreshAfterCall, useServerCallOutcome } from '../features/history/useLineHistory';
import { missedStamp, unseenMissedCalls } from '../recordings/lineHistory';
import { AudioView } from '../features/recordings/AudioView';
import { NotificationOffer } from '../features/settings/NotificationOffer';
import { showSystemNotification } from '../telephony/notifications';
import { Settings } from '../features/settings/Settings';
import { useI18n, type MessageKey } from '../i18n';
import { bindWorkspaceLineSounds } from '../telephony/lineSounds';
import { keypadTone } from '../telephony/audio';
import { useApp, useData, usePhone, type View } from './AppContext';
import { useNow } from './clock';
import { applyTheme, storedTheme } from './theme';

// On a narrow screen the phone sits in the middle of this list, as the main action.
const NAV: Array<[View, MessageKey, typeof History]> = [
  ['journal', 'nav.journal', History], ['contacts', 'nav.contacts', BookUser], ['phone', 'nav.phone', Phone],
  ['audio', 'nav.audio', AudioLines], ['settings', 'nav.settings', SettingsIcon],
];

function useShortcuts() {
  const { phone, store, setPaletteOpen, paletteOpen } = useApp();
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        return setPaletteOpen(!paletteOpen);
      }
      const target = event.target as HTMLElement | null;
      // Single-letter shortcuts never fire while typing, and Escape never hangs up by surprise.
      if (event.metaKey || event.ctrlKey || event.altKey || target?.closest('input, textarea, select, dialog, [contenteditable]')) return;
      const call = phone.getSnapshot().call;
      if (!call || (call.phase !== 'active' && call.phase !== 'held')) return;
      if (event.key.toLowerCase() === 'm') phone.setMuted(!call.muted);
      if (event.key.toLowerCase() === 'h') phone.setHeld(call.phase !== 'held');
      if (call.phase === 'active' && /^[\d*#]$/.test(event.key)) {
        // Same tone as the on-screen keypad, heard only here.
        const { keypadTones, volume } = store.getSnapshot().preferences;
        if (keypadTones && !event.repeat) keypadTone(event.key, volume / 100);
        phone.sendDtmf(event.key);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phone, store, paletteOpen, setPaletteOpen]);
}

function Workspace() {
  const { view, setView, logout, setPaletteOpen, store, phone, notify, recordings, recordingsAccess, announcements: announcementsSource } = useApp();
  const { account, call, otherCall, demo, connection, lineTaken, audioStuck, recoverySince, retryAt } = usePhone();
  const { preferences, calls, callbacks } = useData();
  const { t, language } = useI18n();
  useShortcuts();
  useEffect(() => bindWorkspaceLineSounds(phone, store), [phone, store]);
  const announcements = useAnnouncements(announcementsSource);
  const now = useNow();
  // Journal, contacts and audio can be switched off for the team in Gestion; the server enforces it too.
  const { workspace } = useTeam();
  const journalOn = screenOn(workspace, 'journal');
  useEffect(() => {
    const allowed = allowedView(view, workspace);
    if (allowed !== view) setView(allowed);
  }, [view, workspace, setView]);
  const nav = NAV.filter(([key]) => key === 'journal' || key === 'phone' || key === 'settings' || screenOn(workspace, key as 'contacts' | 'audio'));

  // A callback that comes due is announced once: in the page, and by the system when the person allowed it.
  const announced = useRef(new Set<string>());
  const dueCallbacks = callbacks.filter(callback => !callback.doneAt && callback.dueAt <= now);
  useEffect(() => {
    for (const callback of dueCallbacks) {
      // By moment too: a callback put off or edited is announced again at its new time.
      const alert = `${callback.id}:${callback.dueAt}`;
      if (announced.current.has(alert)) continue;
      announced.current.add(alert);
      // Already late when the page opened: the badge is enough, no burst of alerts.
      if (now - callback.dueAt > 90_000) continue;
      const label = callback.name ?? callback.number;
      notify(t('callbacks.dueToast', { name: label }));
      if (preferences.notifications && !demo && typeof Notification !== 'undefined' && Notification.permission === 'granted')
        showSystemNotification(t('callbacks.notificationTitle'), { body: t('callbacks.notificationBody', { name: label }) + (callback.note ? ` — ${callback.note}` : ''), tag: `apisnixphone-callback-${callback.id}` });
    }
  }, [dueCallbacks, now, notify, preferences.notifications, demo, t]);

  // A single server history feeds the journal and its badge, even on another screen.
  const lineHistory = useLineHistory(recordings, !demo && journalOn && recordingsAccess.state === 'open', connection);
  useServerCallOutcome(phone, call, lineHistory, !demo && journalOn && recordingsAccess.state === 'open');
  useRefreshAfterCall(call, lineHistory.refresh, !demo && journalOn && recordingsAccess.state === 'open');
  const missedCalls = demo ? calls : (lineHistory.history?.calls ?? []);
  // No journal, no missed-call badge: the agent could not open what it announces.
  const unseen = journalOn ? unseenMissedCalls(missedCalls, preferences.missedSeenAt) : [];
  const unseenMissed = unseen.length;
  const markMissedSeen = () => {
    // Loading or failed histories have not been consulted. Never advance past unseen data.
    if (!demo && (!lineHistory.history || lineHistory.error || lineHistory.loading)) return;
    if (unseen.length) store.setPreferences({ missedSeenAt: Math.max(...unseen.map(missedStamp)) });
  };
  const navigate = (next: View) => {
    if (next === 'journal' && !journalOn) return setView('callbacks');
    if (next === 'journal') markMissedSeen();
    setView(next);
  };

  // Callbacks, like the agent screen: a yellow badge in the five minutes before the time, a red one once it has
  // passed, until the callback is done or moved (Franck, 19 December 2026).
  const alerts = callbackAlerts(callbacks, now);
  const alertLabel = alerts.tone ? t(alerts.tone === 'late' ? 'callbacks.lateBadge' : 'callbacks.soonBadge', { count: alerts.count }) : '';

  // The tab title tells what is happening when the page is in the background.
  const incomingCall = otherCall?.phase === 'ringing-in' ? otherCall : call;
  const ringingIn = incomingCall?.phase === 'ringing-in';
  useEffect(() => {
    document.title = ringingIn ? t('title.incoming') : call && call.phase !== 'ended' ? t('title.inCall')
      : unseenMissed ? `(${unseenMissed}) ApisnixPhone` : 'ApisnixPhone';
  }, [ringingIn, call, unseenMissed, t, language]);
  useEffect(() => {
    if (!ringingIn || demo || !preferences.notifications || !document.hidden || typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
    return showSystemNotification(t('banner.incoming'), { body: incomingCall?.remoteName ?? incomingCall?.dialTarget ?? '', tag: `apisnixphone-incoming-${incomingCall?.id}` });
  }, [ringingIn, demo, preferences.notifications, incomingCall?.id, incomingCall?.remoteName, incomingCall?.dialTarget, t]);
  const dark = document.documentElement.dataset.theme === 'dark';
  const inCall = call && call.phase !== 'ended';
  const signOut = () => {
    if (inCall && !window.confirm(t('confirm.signOutInCall'))) return;
    void logout();
  };

  return (
    <div className={'shell' + (view === 'phone' ? ' show-phone' : '')}>
      {demo && <p className="demo-banner"><b>{t('demo.bannerTitle')}</b> {t('demo.bannerText')}</p>}
      <nav className="sidebar" aria-label={t('nav.label')}>
        <a className="brand" href="/" onClick={event => { event.preventDefault(); navigate('journal'); }}>
          <span className="brand-mark"><img src="/apisnix-mark.png" alt="" width={34} height={34} /></span>
          <span className="brand-name">APISNIX<small>ApisnixPhone</small></span></a>
        <p className="nav-caption">{t('nav.caption')}</p>
        <ul>
          {nav.map(([key, navLabel, NavIcon]) => {
            // Without the journal, its entry opens the callbacks it used to hold.
            const [label, Icon] = key === 'journal' && !journalOn ? ['journal.tabCallbacks' as MessageKey, AlarmClock] as const : [navLabel, NavIcon] as const;
            return (
            <li key={key} className={'nav-' + key}><button type="button" className={'nav-item' + (view === key || key === 'journal' && view === 'callbacks' ? ' active' : '') + (key === 'phone' && inCall ? ' in-call' : '')}
              aria-current={view === key || key === 'journal' && view === 'callbacks' ? 'page' : undefined} onClick={() => navigate(key)}>
              <Icon size={key === 'phone' ? 24 : 19} /><span>{t(label)}</span>
              {key === 'journal' && (unseenMissed > 0 || alerts.tone) && <i className={'badge' + (!unseenMissed && alerts.tone === 'soon' ? ' badge-yellow' : '')}
                aria-label={unseenMissed ? t('nav.missedBadge', { count: unseenMissed }) : alertLabel} title={unseenMissed ? undefined : alertLabel}>{unseenMissed || alerts.count}</i>}</button></li>
          ); })}
        </ul>
        <div className="sidebar-foot">
          <Avatar name={account?.username} size={34} />
          <span className="account" title={account?.domain}><b>{account?.username}</b><small>{t(demo ? 'account.demo' : 'account.connected')}</small></span>
          <button type="button" className="icon-button sign-out" aria-label={t('action.signOut')} title={t('action.signOut')} onClick={signOut}><LogOut size={17} /></button>
        </div>
      </nav>

      <div className="main">
        <header className="topbar">
          <button type="button" className="palette-trigger" onClick={() => setPaletteOpen(true)}>
            <Search size={17} aria-hidden="true" /><span>{t('topbar.search')}</span><Kbd>{/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘K' : 'Ctrl K'}</Kbd></button>
          <TopbarCalendar />
          <ConnectionPill />
          <button type="button" className="icon-button" aria-label={t(dark ? 'theme.toLight' : 'theme.toDark')} onClick={() => {
            const theme = dark ? 'light' : 'dark'; store.setPreferences({ theme }); applyTheme(theme);
          }}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
          {/* Always within reach, whatever the height of the window. */}
          <button type="button" className="icon-button sign-out" aria-label={t('action.signOut')} title={t('action.signOut')} onClick={signOut}><LogOut size={18} /></button>
        </header>
        {lineTaken && (
          <div className="line-alert" role="status">
            <ShieldAlert size={17} aria-hidden="true" />
            <p><b>{t('line.takenTitle')}</b> {t('line.takenText')}</p>
            <button type="button" onClick={() => phone.retakeLine()}>{t('line.retake')}</button>
          </div>
        )}
        {audioStuck && !lineTaken && (
          <div className="line-alert" role="alert">
            <AudioLines size={17} aria-hidden="true" />
            <p><b>{t('line.audioStuckTitle')}</b> {t('line.audioStuckText')}</p>
            {!inCall && <button type="button" onClick={() => window.location.reload()}>{t('line.reload')}</button>}
          </div>
        )}
        {connection !== 'ready' && !lineTaken && (
          <div className="line-alert" role="status">
            <WifiOff size={17} aria-hidden="true" />
            <p>{t(recoverySince !== undefined && now - recoverySince >= 10_000 ? 'line.reconnectHelp'
              : connection === 'reconnecting' ? 'line.reconnecting' : 'line.registering')}</p>
            {phone.reconnect && recoverySince !== undefined && now - recoverySince >= 10_000 && !inCall && (
              <button type="button" disabled={now < (retryAt ?? 0)} onClick={() => { void phone.reconnect?.(); }}>
                {t(now < (retryAt ?? 0) ? 'line.retrying' : 'line.reconnect')}
              </button>
            )}
          </div>
        )}
        {/* Visible from every view on narrow screens: hanging up is never hidden behind navigation. */}
        {inCall && view !== 'phone' && (
          <div className="call-banner" role="status">
            <button type="button" onClick={() => setView('phone')}><Phone size={16} /> {t(ringingIn ? 'banner.incoming' : 'banner.active')} · {call.remoteName ?? call.dialTarget}</button>
            <button type="button" className="banner-hangup" aria-label={t('call.hangUp')} onClick={() => phone.hangup()}><PhoneOff size={16} /></button>
          </div>
        )}
        {/* On a wide screen the call script opens over this area (CallScriptCard portal). */}
        <div className="main-stage">
        <div className="content">
          {/* APISNIX announcements head the main screen; the call commands live in the dock, untouched. */}
          {(view === 'journal' || view === 'callbacks' || view === 'phone') && announcements.visible.length > 0 && (
            <ErrorBoundary><AnnouncementList items={announcements.visible} onHide={announcements.hide} /></ErrorBoundary>
          )}
          {/* « Téléphone » is a view of its own only on a narrow screen; on a wide one the dock is always there. */}
          {journalOn && (view === 'journal' || view === 'callbacks') && <nav className="journal-sections tabs" aria-label={t('journal.sections')}>
            <button type="button" className={view === 'journal' ? 'active' : ''} aria-current={view === 'journal' ? 'page' : undefined} onClick={() => navigate('journal')}><History size={16} /> {t('journal.tabCalls')}</button>
            <button type="button" className={view === 'callbacks' ? 'active' : ''} aria-current={view === 'callbacks' ? 'page' : undefined} onClick={() => setView('callbacks')}><AlarmClock size={16} /> {t('journal.tabCallbacks')}{alerts.tone && <i className={'badge' + (alerts.tone === 'soon' ? ' badge-yellow' : '')} aria-label={alertLabel} title={alertLabel}>{alerts.count}</i>}</button>
          </nav>}
          <ErrorBoundary key={view}>
            {journalOn && (view === 'journal' || view === 'phone') && <Journal lineHistory={lineHistory} onSeen={markMissedSeen} />}
            {!journalOn && view === 'phone' && <Callbacks />}
            {view === 'contacts' && <Contacts />}
            {view === 'audio' && <AudioView />}
            {view === 'callbacks' && <Callbacks />}
            {view === 'settings' && <Settings />}
          </ErrorBoundary>
        </div>
        </div>
      </div>
      {/* Mounted once, outside the views: the call survives every navigation. */}
      <PhoneDock />
      <NotificationOffer />
      <CommandPalette />
    </div>
  );
}

export function App({ embedded = false }: { embedded?: boolean }) {
  const { account } = usePhone();
  const { sessionOpen } = useApp();
  // A new language re-renders the whole tree, including the parts that format outside React.
  useI18n();
  useEffect(() => {
    applyTheme(storedTheme());
    // « Système » keeps following the computer when it switches between day and night.
    const media = matchMedia('(prefers-color-scheme: dark)');
    const follow = () => { if (storedTheme() === 'system') applyTheme('system'); };
    media.addEventListener('change', follow);
    return () => media.removeEventListener('change', follow);
  }, []);
  // The workspace stays while the line reconnects; only a closed session returns to sign-in.
  return <>{sessionOpen && account ? <TeamProvider><Workspace /></TeamProvider> : <Login embedded={embedded} />}<Toasts /><ConnectionAlert /></>;
}
