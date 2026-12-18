import type { CallDirection, CallOutcome } from '../domain/types';
import type { ConnectionSample } from '../connection/connection-monitor.mjs';

/** An open WebSocket is not a registered account; a registered account is not an established call. */
export type ConnectionState =
  | 'offline' | 'connecting' | 'registering' | 'ready'
  | 'auth-error' | 'network-error' | 'reconnecting' | 'other-tab-active'
  /** The PBX refuses every connection from this site for a while, after too many refused sign-ins. */
  | 'blocked';

export type CallPhase = 'dialing' | 'ringing-out' | 'ringing-in' | 'active' | 'held' | 'ending' | 'ended';

export interface CallSnapshot {
  id: string;
  direction: CallDirection;
  rawInput: string;
  dialTarget: string;
  /** Remote identity is untrusted text: always rendered as text, never as HTML. */
  remoteName?: string;
  phase: CallPhase;
  muted: boolean;
  /** Hold was requested but the far end has not confirmed it yet. */
  holdPending: boolean;
  startedAt: number;
  answeredAt?: number;
  endedAt?: number;
  outcome?: CallOutcome;
  /** Why the call could not take place, in plain words (blocked microphone…). */
  failure?: string;
  /** Only an unqualified 480; a matching server observation may refine it. Not persisted. */
  awaitingServerOutcome?: boolean;
  dtmf: string;
}

export interface Account {
  username: string;
  domain: string;
}

export interface PhoneSnapshot {
  demo: boolean;
  connection: ConnectionState;
  account: Account | null;
  call: CallSnapshot | null;
  /** Pilot: second conversation, and completed calls awaiting journal persistence. */
  otherCall?: CallSnapshot;
  /** Every other live call of a multi-call account: ringing or waiting on hold. */
  otherCalls?: CallSnapshot[];
  completedCalls?: CallSnapshot[];
  /** Lines this account may use at once (1 unless multi-call). */
  lines?: number;
  /** A second call was placed while the first waits on hold (« Attente puis appeler »). */
  consulting?: boolean;
  /** Both calls of a consultation are mixed together: everyone hears everyone. */
  conference?: boolean;
  switchingCall?: boolean;
  error?: string;
  /** Start of the continuous outage, including successive registration attempts. */
  recoverySince?: number;
  /** Cooldown for the explicit reconnect action. */
  retryAt?: number;
  /** The browser refused to play the remote sound until the person interacts. */
  audioBlocked?: boolean;
  /** Several answered calls in a row never got an audio path in this browser: the page has to be reloaded. */
  audioStuck?: boolean;
  /** The server stopped checking on this browser: the line was most likely opened somewhere else. */
  lineTaken?: boolean;
  /** When the site-wide block ends (ms since epoch); `error` carries the countdown text. */
  blockedUntil?: number;
}

export interface Credentials {
  username: string;
  /** Kept in memory for the session only; never written to any storage. */
  password: string;
}

export interface PhoneController {
  /** Passive media latency only; never reconnects or changes an active call. */
  readConnectionQuality?(): Promise<ConnectionSample | null>;
  getSnapshot(): PhoneSnapshot;
  subscribe(listener: () => void): () => void;
  connect(credentials: Credentials): Promise<void>;
  disconnect(): Promise<void>;
  /** Recheck a signed-in line after wake/network recovery. */
  checkConnection?(): Promise<void>;
  /** Refresh a stuck connection without losing the signed-in workspace. */
  reconnect?(): Promise<void>;
  call(rawInput: string, dialTarget: string, remoteName?: string): void;
  confirmFailure?(id: string, outcome: 'busy' | 'no-answer'): void;
  answer(): void;
  /** Multi-call accounts: act on the call with this id, or on the first matching one. */
  answerWaiting?(id?: string): void;
  declineWaiting?(id?: string): void;
  switchCall?(id?: string): void;
  /** Holds the conversation and places a second, internal call. */
  callSecond?(rawInput: string, dialTarget: string, remoteName?: string, route?: string): Promise<void>;
  /** Bridges the held party with the consulted one, then leaves. */
  completeTransfer?(): Promise<void>;
  /** Mixes the held party, the consulted one and this phone in one conversation. */
  startConference?(): Promise<void>;
  /** Ends the consulted call only; the held conversation resumes. */
  hangupSecond?(): void;
  /** Ends every call. */
  hangupAll?(): void;
  decline(): void;
  hangup(): void;
  /** Transfer one established call; resolves only after the PBX confirms success. */
  transfer?(extension: string): Promise<void>;
  /** Clears an ended call once its wrap-up is done. */
  dismiss(): void;
  setMuted(muted: boolean): void;
  setHeld(held: boolean): void;
  sendDtmf(tone: string): void;
  setInputDevice(deviceId: string): Promise<void>;
  setOutputDevice(deviceId: string): Promise<void>;
  /** Everything the user tuned for sound; applied live, even during a call. */
  applyAudio(settings: AudioSettings): void;
  /** Called from a click: lets the browser play the remote sound it had blocked. */
  resumeAudio(): void;
  /** Registers again from this browser, on the person's explicit request. */
  retakeLine(): void;
}

export interface AudioSettings {
  /** Listening volume of this application, 0–200 (above 100 amplified); not the computer's volume. */
  volume: number;
  /** Microphone sensitivity, 0–200 %, 100 = unchanged. */
  /** Legacy callers may supply this field; capture always uses the original track. */
  micGain: number;
  ringtone: boolean;
  /** Ringtone of the library played for an incoming call. */
  ringtoneSound: string;
  echoCancellation: boolean;
  noiseSuppression: boolean;
}
