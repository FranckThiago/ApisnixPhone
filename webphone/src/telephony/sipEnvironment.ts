import { confirmedTransfer } from './transfer';
import type { Session } from 'sip.js';
import { MediaAccessClient, observeMedia, relayAvailable, type MediaAccess } from './mediaPath';
import { createMediaReader } from '../connection/connection-monitor.mjs';
import type { CallMediaOptions, Manager, SipEnvironment } from './SipPhoneController';

/** Real browser bindings. SIP.js is loaded on demand, so the demonstration never ships it. */
export const browserSipEnvironment: SipEnvironment = {
  async createManager(config, credentials, delegate, microphone, remoteAudio, recoveryContact, mediaForSession) {
    const { Web, UserAgent } = await import('sip.js');
    let registeredOnce = !!recoveryContact;
    let retired = false;
    const mediaAccess = new MediaAccessClient(credentials.username);
    const observers = new Map<string, ReturnType<typeof observeMedia>>();
    // Every line, with or without a relay: did the audio path of this call ever open? No address or SDP is kept.
    const audioPaths = new Map<string, boolean>();
    let prepared: MediaAccess | undefined;
    let preparation = 0;
    const factory = Web.defaultSessionDescriptionHandlerFactory(() => microphone());
    const prepareMedia = async (): Promise<CallMediaOptions> => {
      const generation = ++preparation;
      let access = config.mediaAccess === false ? undefined : await mediaAccess.load();
      if (access?.iceTransportPolicy === 'relay' && !await relayAvailable(access.iceServers)) {
        // Keep TURN as an option, with the original direct path available.
        access = { ...access, iceTransportPolicy: 'all' };
      }
      if (!retired && generation === preparation) prepared = access;
      return { earlyMedia: access?.earlyMedia === true };
    };
    const manager = new Web.SessionManager(config.wssUrl, {
      aor: `sip:${credentials.username}@${config.domain}`,
      delegate: { ...delegate,
        onRegistered: () => { registeredOnce = true; delegate.onRegistered(); },
        onCallAnswered: session => { observers.get(session.id)?.answered(); delegate.onCallAnswered(session); },
        // The controller reads the audio path while acknowledging the hang-up: forget it only afterwards.
        onCallHangup: session => { observers.get(session.id)?.stop(); observers.delete(session.id); prepared = undefined; delegate.onCallHangup(session); audioPaths.delete(session.id); },
      },
      // Do not steal the line from another device after an outage.
      registerGuard: async () => {
        if (retired) return true;
        if (!registeredOnce) return false;
        const holds = await holdsLine();
        if (holds === false) delegate.onLineTaken?.();
        return retired || holds === false || holds === null;
      },
      // One by default; only the account-scoped controller can request two sessions.
      maxSimultaneousSessions: config.maxCalls ?? 1,
      media: { constraints: { audio: true, video: false }, remote: mediaForSession ? session => ({ audio: mediaForSession(session).audio }) : { audio: remoteAudio } },
      // A refused REGISTER is final: no loop of attempts against the PBX.
      registrationRetry: false,
      // One recovery loop, owned by the controller, including clean socket closes.
      reconnectionAttempts: 0,
      registererOptions: { expires: 300, refreshFrequency: 50 },
      // RFC 2833 telephone-event over RTP, as the existing WebRTC path does.
      sendDTMFUsingSessionDescriptionHandler: true,
      userAgentOptions: {
        authorizationUsername: credentials.username,
        // In memory for this session only.
        authorizationPassword: credentials.password,
        transportOptions: { server: config.wssUrl, keepAliveInterval: 30, traceSip: false },
        ...(recoveryContact ? { contactName: recoveryContact } : {}),
        contactParams: { transport: 'wss' },
        // Recognisable in the PBX's peer list and in supervision.
        // Keep the browser prefix recognised by the deployed abandoned-call guard.
        userAgentString: `ApisnixPhoneWeb/0.1.0 ${config.embedded ? 'ApisnixPhoneAPI/0.1.0 ' : ''}SIP.js/0.21.2`,
        logBuiltinEnabled: false,
        logConfiguration: false,
        // The original microphone track goes directly to the call, without Web Audio.
        sessionDescriptionHandlerFactory: (session, options) => {
          const access = prepared && prepared.expiresAt > Date.now() + 60_000 ? prepared : undefined;
          const directServers = config.iceServers?.length ? [{ urls: config.iceServers }] : [{ urls: 'stun:stun.l.google.com:19302' }];
          const sessionFactory = mediaForSession ? Web.defaultSessionDescriptionHandlerFactory(() => mediaForSession(session).microphone()) : factory;
          const handler = sessionFactory(session, access ? { ...options, peerConnectionConfiguration: {
            iceServers: access.iceTransportPolicy === 'relay' ? access.iceServers : [...directServers, ...access.iceServers],
            iceTransportPolicy: access.iceTransportPolicy,
          } } : options) as InstanceType<typeof Web.SessionDescriptionHandler>;
          const pc = handler.peerConnection;
          if (pc) {
            if (!audioPaths.has(session.id)) audioPaths.set(session.id, false);
            const opened = () => {
              if (['connected', 'completed'].includes(pc.iceConnectionState) || pc.connectionState === 'connected') audioPaths.set(session.id, true);
            };
            pc.addEventListener('iceconnectionstatechange', opened);
            pc.addEventListener('connectionstatechange', opened);
            opened();
          }
          if (pc && access) {
            const observer = observeMedia(pc, access.iceTransportPolicy, metrics => { void mediaAccess.report(access, metrics); });
            observers.set(session.id, observer);
            const close = handler.close.bind(handler);
            handler.close = () => { observer.stop(); observers.delete(session.id); close(); };
          }
          return handler;
        },
        sessionDescriptionHandlerFactoryOptions: {
          // Audio goes through the PBX's public address: do not hold the call back waiting for every ICE candidate.
          iceGatheringTimeout: 2000,
          ...(config.iceServers?.length ? { peerConnectionConfiguration: { iceServers: [{ urls: config.iceServers }] } } : {}),
        },
      },
    });
    // SIP.js 0.21.2 checks `length > max` before adding an incoming session.
    // Reject BEFORE its handler: initSession would replace the controller's call,
    // and rejecting afterwards could run shared media cleanup on the first call.
    const userAgentDelegate = manager.userAgent.delegate;
    const receiveInvite = userAgentDelegate?.onInvite;
    if (!receiveInvite) throw new Error('Missing SIP incoming-call handler');
    manager.userAgent.delegate = { ...userAgentDelegate, onInvite: invitation => {
      if (retired || manager.managedSessions.length >= (config.maxCalls ?? 1) || !delegate.canReceiveCall()) {
        // A cancellation or transport loss can race with this response. Never let
        // that failure reach the current call's error/hangup/media callbacks.
        void invitation.reject({ statusCode: 486 }).catch(() => undefined);
        return;
      }
      receiveInvite.call(userAgentDelegate, invitation);
    } };
    const transport = manager.userAgent.transport;
    /**
     * Asks the PBX which device holds the account: a REGISTER without Contact is a query (RFC 3261 §10.2.3),
     * it changes nothing and the answer lists the registered contact. Ours carries a random user part,
     * so the comparison is exact. null = no usable answer: never conclude anything from it.
     */
    const holdsLine = () => new Promise<boolean | 'missing' | null>(resolve => {
      const server = UserAgent.makeURI(`sip:${config.domain}`);
      const account = UserAgent.makeURI(`sip:${credentials.username}@${config.domain}`);
      const mine = manager.userAgent.contact.uri.user;
      if (!server || !account || !mine || !transport.isConnected()) return resolve(null);
      const timer = setTimeout(() => resolve(null), 8000);
      const settle = (value: boolean | 'missing' | null) => { clearTimeout(timer); resolve(value); };
      try {
        const core = manager.userAgent.userAgentCore;
        core.request(core.makeOutgoingRequestMessage('REGISTER', server, account, account, {}), {
          onAccept: response => {
            const contacts = response.message.getHeaders('contact');
            // A confirmed empty binding can be repaired; an unanswered query cannot.
            settle(contacts.length ? contacts.some(contact => contact.includes(`sip:${mine}@`)) : 'missing');
          },
          onReject: () => settle(null),
        });
      } catch {
        settle(null);
      }
    });
    const dropSilently = async () => {
      retired = true;
      observers.forEach(observer => observer.stop()); observers.clear(); audioPaths.clear();
      // Socket first: SIP.js un-registers while stopping, and that must not reach the PBX.
      const closing = transport.disconnect().catch(() => undefined);
      // Stop SessionManager immediately too, so its native online listener cannot
      // resurrect this retired instance while the socket close is still pending.
      await manager.disconnect().catch(() => undefined);
      await closing;
    };
    const readMedia = createMediaReader();
    const readConnectionQuality = async (session: unknown) => {
      const pc = (session as { sessionDescriptionHandler?: { peerConnection?: RTCPeerConnection } }).sessionDescriptionHandler?.peerConnection;
      const result = await readMedia(pc);
      return result ? { ...result, key: pc } : null;
    };
    const sentAudioPackets = async (session: unknown) => {
      const handler = (session as { sessionDescriptionHandler?: { peerConnection?: RTCPeerConnection } }).sessionDescriptionHandler;
      const stats = await handler?.peerConnection?.getStats();
      if (!stats) return null;
      let packets: number | null = null;
      stats.forEach(report => { if (report.type === 'outbound-rtp' && report.kind === 'audio') packets = (packets ?? 0) + (report.packetsSent ?? 0); });
      return packets;
    };
    const mediaConnected = (session: { id: string }) => audioPaths.get(session.id);
    // Three-way conversation mixed in the browser: each call is sent the microphone plus the other call.
    let conference: { ids: string[]; context: AudioContext; gain: GainNode; restore: Array<() => void> } | undefined;
    const peer = (session: { sessionDescriptionHandler?: unknown }) =>
      (session.sessionDescriptionHandler as InstanceType<typeof Web.SessionDescriptionHandler> | undefined)?.peerConnection;
    const setConference = (sessions: Array<{ id: string }> | undefined, micMuted = false) => {
      const ids = sessions?.map(session => session.id) ?? [];
      if (conference && conference.ids.join() === ids.join()) { conference.gain.gain.value = micMuted ? 0 : 1; return; }
      if (conference) {
        conference.restore.forEach(undo => undo());
        void conference.context.close().catch(() => undefined);
        conference = undefined;
      }
      const members = manager.managedSessions.map(item => item.session).filter(session => ids.includes(session.id));
      if (members.length < 2) return;
      const context = new AudioContext();
      const gain = context.createGain();
      gain.gain.value = micMuted ? 0 : 1;
      const restore: Array<() => void> = [];
      const remote = (session: (typeof members)[number]) => peer(session)?.getReceivers().find(receiver => receiver.track?.kind === 'audio')?.track;
      let micConnected = false;
      for (const session of members) {
        const sender = peer(session)?.getSenders().find(candidate => candidate.track?.kind === 'audio');
        const original = sender?.track;
        if (!sender || !original) continue;
        const destination = context.createMediaStreamDestination();
        if (!micConnected) { context.createMediaStreamSource(new MediaStream([original])).connect(gain); micConnected = true; }
        gain.connect(destination);
        for (const other of members) {
          const track = other === session ? undefined : remote(other);
          if (track) { track.enabled = true; context.createMediaStreamSource(new MediaStream([track])).connect(destination); }
        }
        original.enabled = true;
        const mixed = destination.stream.getAudioTracks()[0]!;
        void sender.replaceTrack(mixed).catch(() => undefined);
        restore.push(() => { void sender.replaceTrack(original).catch(() => undefined); mixed.stop(); });
        const own = remote(session);
        if (own) own.enabled = true;
      }
      conference = { ids, context, gain, restore };
    };
    const focusSession = (selected: { id: string } | undefined) => {
      if (conference) return;
      for (const { session } of manager.managedSessions) {
        const handler = session.sessionDescriptionHandler as InstanceType<typeof Web.SessionDescriptionHandler> | undefined;
        const pc = handler?.peerConnection;
        const audible = session.id === selected?.id && !manager.isHeld(session);
        pc?.getReceivers().forEach(receiver => { if (receiver.track?.kind === 'audio') receiver.track.enabled = audible; });
        pc?.getSenders().forEach(sender => { if (sender.track?.kind === 'audio') sender.track.enabled = audible && !manager.isMuted(session); });
      }
    };
    const transfer = (session: Session, destination: string) => {
      const uri = UserAgent.makeURI(destination);
      if (!uri) return Promise.reject(new Error('Invalid transfer destination'));
      return confirmedTransfer(session, uri);
    };
    const attendedTransfer = (session: Session, target: Session) => confirmedTransfer(session, target);
    return Object.assign(manager, { transfer, attendedTransfer, setConference, readConnectionQuality, focusSession, prepareMedia, contactName: manager.userAgent.contact.uri.user!, dropSilently, holdsLine, sentAudioPackets, mediaConnected }) as unknown as Manager;
  },

  createRemoteAudio() {
    // Lives outside every view, so navigation never cuts the sound.
    const audio = document.createElement('audio');
    audio.autoplay = true;
    audio.setAttribute('playsinline', '');
    audio.hidden = true;
    document.body.append(audio);
    return audio;
  },

  // The page answers for the caller's own address only; a short timeout keeps a slow server from delaying the message.
  async blockStatus(url) {
    const control = new AbortController();
    const timer = setTimeout(() => control.abort(), 4000);
    try {
      const response = await fetch(url, { cache: 'no-store', signal: control.signal });
      if (!response.ok) return null;
      const body = await response.json() as { bloque?: unknown; reste?: unknown; ponderes?: unknown; restants?: unknown; prochain?: unknown };
      const counter = body.restants === undefined ? {} : { weighted: Number(body.ponderes) || 0, left: Number(body.restants) || 0, nextBlock: Number(body.prochain) || 0 };
      return { blocked: body.bloque === true, remaining: Number(body.reste) || 0, ...counter };
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  },
};

export function sipConfigFromEnv(env: ImportMetaEnv, embedded = false) {
  const domain = String(env.VITE_SIP_DOMAIN ?? '').trim();
  const wssUrl = String(env.VITE_SIP_WSS_URL ?? '').trim();
  const iceServers = String(env.VITE_ICE_SERVERS ?? '').split(',').map(url => url.trim()).filter(Boolean);
  if (env.VITE_APP_MODE !== 'live') return null;
  if (!/^[a-z0-9.-]+$/i.test(domain) || !/^wss:\/\/[^\s]+$/i.test(wssUrl)) throw new Error('VITE_SIP_DOMAIN et VITE_SIP_WSS_URL (wss://) sont requis en mode live.');
  // The PBX web server says whether this site is blocked (same host as the SIP domain unless overridden).
  const statusUrl = String(env.VITE_BLOCK_STATUS_URL ?? '').trim() || `https://${domain}/agc/apisnix/etat-telephonie.php`;
  const callWaitingLines = String(env.VITE_CALL_WAITING_LINES ?? '').split(',').map(line => line.trim()).filter(line => line === '*' || /^[a-zA-Z0-9_-]{1,64}$/.test(line));
  return { domain, wssUrl, iceServers, statusUrl, callWaitingLines, embedded };
}
