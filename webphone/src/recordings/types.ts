/** One audio file of a call, as the recordings service knows it. */
export interface RecordingFile {
  id: string;
  /** `available` can be played or downloaded; `processing` will be, a few minutes after the call. */
  state: 'available' | 'processing';
  /** Recorded seconds when the service knows them. */
  durationSeconds: number | null;
  createdAt: number;
}

/** A call of the person's own phone, as the service saw it, with its audio files. */
export interface RecordedCall {
  id: string;
  number: string;
  direction: 'outbound' | 'inbound' | 'unknown';
  startedAt: number;
  files: RecordingFile[];
}

export interface RecordingsIdentity {
  name: string;
  /** Extension of the phone whose recordings are served. */
  extension: string;
  /** Display name chosen in supervision, if any. */
  alias?: string;
}

export interface PageInfo {
  page: number;
  pageCount: number;
}

export interface RecordingsListing extends PageInfo {
  /** The server limited the result; older files may not be shown. */
  truncated?: boolean;
  calls: RecordedCall[];
  /** The service is still importing recent calls: the list may grow on the next refresh. */
  catchingUp: boolean;
  /** The service no longer receives data: what is shown may be stale. */
  stale: boolean;
}

/** A server-observed call of this line; its journal is independent of this browser. */
export interface LineCall {
  id: string;
  number: string;
  direction: 'outbound' | 'inbound';
  startedAt: number;
  answeredAt?: number;
  endedAt?: number;
  outcome: 'answered' | 'no-answer' | 'missed' | 'busy' | 'failed' | 'cancelled' | 'unknown' | 'answered-elsewhere' | 'group-unanswered';
  /** Incoming: the DID that received the call, when the PBX recorded one. */
  did?: string;
}

export interface LineHistory extends PageInfo {
  calls: LineCall[];
  dailyStats?: LineDayStats;
  truncated: boolean;
  catchingUp: boolean;
  stale: boolean;
}

export interface LineSearch {
  query: string;
  direction: 'all' | 'outbound' | 'inbound' | 'missed';
  callingCodes: string[];
}

export type RecordingSearch = Pick<LineSearch, 'query' | 'callingCodes'>;
/** Same ranking as the supervision journal: newest first, or by recorded duration over the whole period. */
export type AudioOrder = 'recent' | 'audio_desc' | 'audio_asc';

export interface LineDayStats {
  /** Start and end of the server's reporting day, in milliseconds. */
  begin: number;
  end: number;
  count: number;
  outbound: number;
  outboundAnswered: number;
  missed: number;
  talkSeconds: number;
}

export type Period = 'today' | 'yesterday' | 'week' | 'month' | 'quarter';

/**
 * Access to the recordings of one's own phone. The service has the PBX confirm the
 * line's credentials itself, then serves only that phone.
 */
export interface RecordingsSource {
  /** True when this browser holds a valid session on the service. */
  session(): Promise<RecordingsIdentity | null>;
  /** Opens the recordings of the line itself: the PBX confirms the line's credentials, nothing else is typed. */
  openWithLine(username: string, password: string): Promise<RecordingsIdentity>;
  signOut(): Promise<void>;
  /** Order left by a supervisor for this line, if any (connection/signOutOrder.ts). */
  signOutOrder?(): Promise<{ id: number; mode: 'after' | 'now' } | null>;
  signOutDone?(id: number): Promise<void>;
  list(period: Period, page?: number, search?: RecordingSearch, order?: AudioOrder): Promise<RecordingsListing>;
  history(page?: number, search?: LineSearch): Promise<LineHistory>;
  /** Same file, streamed for listening or sent as an attachment for download. */
  audioUrl(fileId: string, download: boolean): string | Promise<string>;
}

export class RecordingsError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}
