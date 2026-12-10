import { configureEmbeddedSession, redeemTicket } from '../http/embeddedSession';
import { useEffect, useRef, useState } from 'react';
import { LogOut, ShieldCheck } from 'lucide-react';
import { App } from '../app/App';
import { AppProvider, useApp, usePhone } from '../app/AppContext';
import { useI18n } from '../i18n';
import { allowedOrigins, authorizedMessage, command, envelope, PROTOCOL, type PhoneEvent, type ResultCode } from './protocol';
import { prepareResult, publicCall, publicState } from './state';
import { validContact, visibleContact, type ContactContext } from './contact';
import { ContactCard } from './ContactCard';
import { ConferencePhone } from '../vicidial/ConferencePhone';

type Parent = { origin: string; channel: string };
const origins = allowedOrigins(import.meta.env.VITE_EMBED_ALLOWED_ORIGINS, location.origin, import.meta.env.VITE_APP_MODE !== 'live', import.meta.env.DEV);
const apiBase = String(import.meta.env.VITE_RECORDINGS_URL ?? '/api').replace(/\/$/, '');
const conferenceMode = new URLSearchParams(location.search).get('mode') === 'conference';
function Phone({ parent }: { parent: Parent }) {
  const { phone, sessionOpen, setDial, setView, login, logout } = useApp();
  const signingIn = useRef(false);
  const snapshot = usePhone();
  const { t } = useI18n();
  const seenCalls = useRef(new Map<string, string>());
  const [contactContext, setContactContext] = useState<ContactContext | null>(null);
  const currentCallId = snapshot.call && snapshot.call.phase !== 'ended' ? snapshot.call.id : null;
  const contact = visibleContact(contactContext, sessionOpen, currentCallId);
  // Clear on every session/call boundary, including a logout followed by a new login.
  useEffect(() => phone.subscribe(() => {
    const value = phone.getSnapshot();
    const callId = value.call && value.call.phase !== 'ended' ? value.call.id : null;
    setContactContext(current => value.connection === 'offline' || current && current.callId !== callId ? null : current);
  }), [phone]);
  useEffect(() => {
    const send = (event: PhoneEvent) => window.parent.postMessage({ ...event, protocol: PROTOCOL, channel: parent.channel }, parent.origin);
    send({ type: 'ready' });
    send({ type: 'state', state: publicState(phone.getSnapshot(), sessionOpen) });
    const receive = (event: MessageEvent<unknown>) => {
      if (!authorizedMessage(event, window.parent, new Set([parent.origin]), parent.channel)) return;
      if (envelope(event.data) && event.data.type === 'hello') {
        send({ type: 'ready' }); send({ type: 'state', state: publicState(phone.getSnapshot(), sessionOpen) });
        if (conferenceMode && sessionOpen && phone.getSnapshot().call) send({ type: 'call', call: publicCall(phone.getSnapshot().call!) });
      }
      if (!command(event.data)) return;
      if (event.data.type === 'set-contact') {
        const value = phone.getSnapshot();
        const callId = value.call && value.call.phase !== 'ended' ? value.call.id : null;
        const code = !sessionOpen ? 'not-connected' : !validContact(event.data.contact) ? 'invalid-contact'
          : (event.data.callId ?? null) !== callId ? 'stale-call' : 'contact-updated';
        if (code === 'contact-updated') setContactContext(event.data.contact === null ? null : { contact: event.data.contact as NonNullable<ContactContext>['contact'], callId });
        send({ type: 'result', requestId: event.data.requestId, code });
        return;
      }
      if (event.data.type === 'sign-in') {
        const { requestId, ticket } = event.data;
        const answer = (code: ResultCode) => send({ type: 'result', requestId, code });
        if (sessionOpen || signingIn.current) { answer('already-connected'); return; }
        signingIn.current = true;
        // The ticket is spent whatever happens next; the access it gives is handed to the ordinary sign-in.
        void redeemTicket(apiBase, ticket).then(async access => {
          if (!access) return answer('sign-in-refused');
          answer(await login(access) ? 'signed-in' : 'sign-in-failed');
        }).catch(() => answer('sign-in-failed')).finally(() => { signingIn.current = false; });
        return;
      }
      const code = conferenceMode ? 'call-in-progress' : prepareResult(event.data.number, phone.getSnapshot(), sessionOpen);
      if (code === 'prepared') {
        if (phone.getSnapshot().call?.phase === 'ended') phone.dismiss();
        setDial(event.data.number); setView('phone');
      }
      send({ type: 'result', requestId: event.data.requestId, code });
    };
    window.addEventListener('message', receive);
    return () => window.removeEventListener('message', receive);
  }, [parent, phone, sessionOpen, setDial, setView, login]);
  useEffect(() => {
    window.parent.postMessage({ protocol: PROTOCOL, channel: parent.channel, type: 'state', state: publicState(snapshot, sessionOpen) }, parent.origin);
    if (!sessionOpen) { seenCalls.current.clear(); return; }
    for (const call of [...snapshot.completedCalls ?? [], snapshot.call, snapshot.otherCall]) {
      if (!call) continue;
      const value = publicCall(call);
      const signature = JSON.stringify(value);
      if (seenCalls.current.get(call.id) === signature) continue;
      seenCalls.current.set(call.id, signature);
      window.parent.postMessage({ protocol: PROTOCOL, channel: parent.channel, type: 'call', call: value }, parent.origin);
    }
    // Keep only a small replay window, even through long agent sessions.
    if (seenCalls.current.size > 100) seenCalls.current.delete(seenCalls.current.keys().next().value!);
  }, [snapshot, sessionOpen, parent]);
  // Kept in the embedded header because the ordinary mobile phone view hides its top bar.
  const signOut = () => {
    if (publicState(snapshot, sessionOpen).inCall && !confirm(t('confirm.signOutInCall'))) return;
    void logout();
  };
  return <div className="embed-root">
    <header className="embed-header"><img src="/apisnix-mark.png" alt="" width={28} height={28} /><strong>ApisnixPhone</strong>
      <span>{sessionOpen ? t('embed.line', { phone: snapshot.account?.username ?? '' }) : t('embed.secure')}</span>
      {sessionOpen && <button className="icon-button" aria-label={t('action.signOut')} onClick={signOut}><LogOut size={17} /></button>}
    </header>
    {contact && <ContactCard contact={contact} />}
    <div className="embed-body">{conferenceMode ? <ConferencePhone /> : <App embedded />}</div>
  </div>;
}
export function EmbeddedPhone() {
  const [parent, setParent] = useState<Parent | null>(null);
  const { t } = useI18n();
  useEffect(() => {
    let stopped = false;
    let checking = false;
    const receive = async (event: MessageEvent<unknown>) => {
      if (window.parent === window || event.source !== window.parent || !envelope(event.data) || event.data.type !== 'hello' || parent || checking) return;
      const next = { origin: event.origin, channel: event.data.channel };
      checking = true;
      try {
        let permitted = origins.has(next.origin);
        if (import.meta.env.VITE_APP_MODE === 'live' && !import.meta.env.DEV || !permitted) {
          const response = await fetch('/api/embed-policy?origin=' + encodeURIComponent(next.origin), { credentials: 'omit', cache: 'no-store', signal: AbortSignal.timeout(5000) });
          const value = response.ok ? await response.json() : null;
          permitted = value?.allowed === true && value.origin === next.origin;
        }
        if (!stopped && permitted) {
          if (import.meta.env.VITE_APP_MODE === 'live') configureEmbeddedSession(next.origin);
          setParent(current => current ?? next);
        }
      } catch { /* An unavailable policy never authorizes a parent. */ }
      finally { checking = false; }
    };
    window.addEventListener('message', receive);
    return () => { stopped = true; window.removeEventListener('message', receive); };
  }, [parent]);
  if (!parent) return <main className="embed-wait"><ShieldCheck size={32} /><h1>{t('embed.waitTitle')}</h1><p>{t('embed.waitText')}</p></main>;
  return <AppProvider embedded recordCalls={!conferenceMode}><Phone parent={parent} /></AppProvider>;
}
