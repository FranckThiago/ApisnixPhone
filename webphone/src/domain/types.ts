import { t, type MessageKey } from '../i18n';

export type CallDirection = 'outbound' | 'inbound';
export type CallOutcome = 'answered' | 'no-answer' | 'busy' | 'failed' | 'cancelled' | 'declined' | 'missed' | 'unknown'
  /** Ring-group results seen by the server only: a colleague answered, or nobody did and the missed call belongs to another line. Never a missed call of this line. */
  | 'answered-elsewhere' | 'group-unanswered';

export interface ContactNumber {
  label: string;
  /** Exactly as the user entered it. */
  value: string;
}

export interface Contact {
  id: string;
  name: string;
  company?: string;
  numbers: ContactNumber[];
  favorite: boolean;
  note?: string;
  createdAt: number;
  updatedAt: number;
}

/** A call observed by this browser only, never the whole line. */
export interface CallRecord {
  id: string;
  direction: CallDirection;
  dialTarget: string;
  /** Original incoming caller ID, before concordant provider metadata recovery. */
  receivedNumber?: string;
  remoteName?: string;
  startedAt: number;
  answeredAt?: number;
  endedAt: number;
  outcome: CallOutcome;
  /** Diagnostic shown in this device's journal when an observed call failed. */
  failure?: string;
  note?: string;
  tags: string[];
  /** Incoming: the DID (public number) that received the call, when the service knows it. */
  did?: string;
}

/** A promise to call someone back, kept on this device like the rest of the data. */
export interface Callback {
  id: string;
  /** Exactly as it will be dialled. */
  number: string;
  name?: string;
  dueAt: number;
  note?: string;
  createdAt: number;
  doneAt?: number;
}

export type Theme = 'light' | 'dark' | 'system';

export interface Preferences {
  theme: Theme;
  language?: 'fr' | 'en' | 'es';
  /** Legacy profile field, retained for server/older-client compatibility; no display effect. */
  density: 'comfortable' | 'compact';
  /** Listening volume, 0–200 %: above 100 % the voice and the sounds are amplified. */
  volume: number;
  /** Legacy persisted field, normalized to 100 % on every profile load/update. */
  micGain: number;
  ringtone: boolean;
  /** Ringtone of the library; an unknown one falls back to the original. */
  ringtoneSound: string;
  /** Short cues when the line becomes ready or is lost. */
  lineSounds: boolean;
  /** The dual tone of a classic phone under each key of the pad. */
  keypadTones: boolean;
  echoCancellation: boolean;
  noiseSuppression: boolean;
  inputDevice: string;
  outputDevice: string;
  notifications: boolean;
  /** Always on for live server profiles; legacy opt-in for device profiles. */
  persist: boolean;
  /** Missed calls completed at or before this were explicitly consulted; shared with the line profile. */
  missedSeenAt: number;
  /** Same idea for callbacks that came due: opening « Rappels » acknowledges them. */
  callbacksSeenAt: number;
}

/** Top of the listening volume, in %: a media element stops at 100, the rest is amplified. */
export const MAX_VOLUME = 200;
/**
 * Colour of the listening volume: red below 40 %, orange to 69 %, green to 119 %, then brown from 120 % and
 * black above 150 %, because amplifying carries risks (echo for the other person, distortion). The icon follows it.
 */
export type VolumeTone = 'bad' | 'warn' | 'ok' | 'hot' | 'max';
export const volumeTone = (volume: number): VolumeTone =>
  (volume > 150 ? 'max' : volume >= 120 ? 'hot' : volume >= 70 ? 'ok' : volume >= 40 ? 'warn' : 'bad');

export const DEFAULT_PREFERENCES: Preferences = {
  theme: 'system',
  density: 'comfortable',
  volume: 100,
  micGain: 100,
  ringtone: true,
  ringtoneSound: 'classique',
  lineSounds: true,
  keypadTones: true,
  echoCancellation: true,
  noiseSuppression: true,
  inputDevice: 'default',
  outputDevice: 'default',
  notifications: false,
  persist: false,
  missedSeenAt: 0,
  callbacksSeenAt: 0,
};

/** Stored under their French name, whatever the language: data saved before stays readable. */
export const CALL_TAGS = ['Intéressé', 'À rappeler', 'Rendez-vous', 'Pas intéressé', 'Mauvais numéro', 'Messagerie'] as const;
export type CallTag = typeof CALL_TAGS[number];
/** The tag a scheduled callback adds to its call. */
export const CALLBACK_TAG: CallTag = 'À rappeler';

const TAG_LABELS: Record<CallTag, MessageKey> = {
  'Intéressé': 'tag.interested', 'À rappeler': 'tag.callBack', 'Rendez-vous': 'tag.meeting',
  'Pas intéressé': 'tag.notInterested', 'Mauvais numéro': 'tag.wrongNumber', 'Messagerie': 'tag.voicemail',
};

/** One status per call (Franck, 14 Dec 2026): choosing one replaces the previous, choosing it again clears it. */
export const chooseTag = (tags: readonly string[], tag: string): string[] => (tags.includes(tag) ? [] : [tag]);

/** A scheduled callback marks the call « À rappeler » only when the agent has not chosen a status yet. */
export const callbackTags = (tags: readonly string[]): string[] | null => (tags.length ? null : [CALLBACK_TAG]);

/**
 * The call this device recorded for a call of the line history, to show the agent's status and notes there.
 * Same direction, same number (last nine digits, whatever the prefix) and a start within two minutes; the closest wins.
 */
export function matchLocalCall(local: readonly CallRecord[], call: { direction: CallDirection; number: string; startedAt: number }): CallRecord | undefined {
  const tail = (value: string) => value.replace(/\D/g, '').slice(-9);
  const wanted = tail(call.number);
  if (wanted.length < 6) return undefined;
  let best: CallRecord | undefined;
  for (const record of local) {
    const gap = Math.abs(record.startedAt - call.startedAt);
    if (record.direction !== call.direction || gap > 120_000 || tail(record.dialTarget) !== wanted) continue;
    if (!best || gap < Math.abs(best.startedAt - call.startedAt)) best = record;
  }
  return best;
}

/** A tag as shown in the current language. */
export const tagLabel = (tag: string) => (tag in TAG_LABELS ? t(TAG_LABELS[tag as CallTag]) : tag);

export const outcomeLabel = (outcome: CallOutcome) => t(`outcome.${outcome}`);

export function talkSeconds(call: Pick<CallRecord, 'answeredAt' | 'endedAt'>): number {
  // Ringing and early media are not a conversation.
  return call.answeredAt ? Math.max(0, Math.round((call.endedAt - call.answeredAt) / 1000)) : 0;
}

/** What a click on the speaker does: silence the listening volume, or bring back the level it had before. */
export function toggledVolume(volume: number, before: number): { volume: number; before: number } {
  return volume > 0 ? { volume: 0, before: volume } : { volume: before > 0 ? before : 100, before };
}
