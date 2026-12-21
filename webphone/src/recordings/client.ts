import { sessionFetch, isEmbeddedSession, openEmbeddedSession, clearEmbeddedSession } from '../http/embeddedSession';
import { customerNumber, sameNumber } from '../domain/numbers';
import { fold } from '../domain/format';
import type { Contact } from '../domain/types';
import { language, t } from '../i18n';
import { RecordingsError, type LineCall, type LineHistory, type LineSearch, type Period, type RecordedCall, type RecordingFile, type RecordingSearch, type RecordingsIdentity, type RecordingsListing, type RecordingsSource, type AudioOrder } from './types';

type Fetch = typeof fetch;

interface ServiceRecording { id: string; state: string; duration: number | null; created_at: number }
interface ServiceEntry { entry_id?: string; id: number | null; number: string; direction: string | null; started_at: number; answered_at?: number | null; ended_at?: number | null; outcome?: string; complete?: number; did?: string | null; recordings?: ServiceRecording[] }
interface ServiceDashboard {
  journal?: ServiceEntry[];
  truncated?: boolean;
  recordings_truncated?: boolean;
  journal_fresh?: boolean;
  journal_caught_up?: boolean;
  page?: number;
  page_count?: number;
  daily_stats?: { begin: number; end: number; count: number; outbound: number; outbound_answered: number; missed: number; talk_seconds: number };
}
interface ServiceMe { user: { name: string; role: string }; endpoint: { extension: string; alias: string } | null; csrf: string }


/** Local calendar day as the service expects it (YYYY-MM-DD), for the person's own clock. */
export function dayString(stamp: number): string {
  const d = new Date(stamp);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function periodBounds(period: Period, now = Date.now()): { from: string; to: string } {
  const day = (offset: number) => { const date = new Date(now); date.setDate(date.getDate() - offset); return dayString(date.getTime()); };
  if (period === 'yesterday') return { from: day(1), to: day(1) };
  if (period === 'month') return { from: day(29), to: day(0) };
  if (period === 'week') return { from: day(6), to: day(0) };
  if (period === 'quarter') {
    const today = new Date(now);
    const target = new Date(today.getFullYear(), today.getMonth() - 3, 1);
    const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
    target.setDate(Math.min(today.getDate(), lastDay));
    return { from: dayString(target.getTime()), to: day(0) };
  }
  return { from: day(0), to: day(0) };
}

/** Turns the service's journal into calls that carry at least one audio file. */
export function toRecordedCalls(entries: ServiceEntry[]): RecordedCall[] {
  const calls: RecordedCall[] = [];
  for (const entry of entries) {
    const files: RecordingFile[] = (entry.recordings ?? []).map(file => ({
      id: String(file.id),
      state: file.state === 'available' ? 'available' : 'processing',
      durationSeconds: typeof file.duration === 'number' && file.duration >= 0 ? file.duration : null,
      createdAt: Math.round(file.created_at * 1000),
    }));
    if (!files.length) continue;
    calls.push({
      id: entry.entry_id ?? (entry.id === null ? 'audio:' + files[0]!.id : 'call:' + entry.id),
      number: customerNumber(entry.number ?? ''),
      direction: entry.direction === 'inbound' ? 'inbound' : entry.direction === 'outbound' ? 'outbound' : 'unknown',
      startedAt: Math.round(entry.started_at * 1000),
      files,
    });
  }
  return calls;
}

export function toLineCalls(entries: ServiceEntry[]): LineCall[] {
  return entries.filter(entry => entry.id !== null && (entry.direction === 'inbound' || entry.direction === 'outbound'))
    .map(entry => {
      const outcome = entry.complete === 0 ? 'unknown'
        : entry.outcome === 'ANSWERED' ? 'answered'
        : entry.direction === 'inbound' && !entry.answered_at && ['NO_ANSWER', 'BUSY', 'CANCELLED', 'FAILED'].includes(entry.outcome ?? '') ? 'missed'
        // Ring groups: the call rang here, yet it is not a missed call of this line.
        : entry.outcome === 'ANSWERED_ELSEWHERE' ? 'answered-elsewhere'
        : entry.outcome === 'GROUP_UNATTRIBUTED' ? 'group-unanswered'
        : entry.outcome === 'NO_ANSWER' ? 'no-answer'
        : entry.outcome === 'BUSY' ? 'busy'
        : entry.outcome === 'CANCELLED' ? 'cancelled'
        : entry.outcome === 'FAILED' ? 'failed' : 'unknown';
      return { id: entry.entry_id ?? `call:${entry.id}`, number: customerNumber(entry.number ?? ''), direction: entry.direction as 'inbound' | 'outbound',
        startedAt: Math.round(entry.started_at * 1000), answeredAt: entry.answered_at ? Math.round(entry.answered_at * 1000) : undefined,
        endedAt: entry.ended_at ? Math.round(entry.ended_at * 1000) : undefined, outcome,
        ...(entry.direction === 'inbound' && typeof entry.did === 'string' && /^\+?\d{2,20}$/.test(entry.did) ? { did: entry.did } : {}) };
    });
}

/**
 * The agent access of the supervision service, reached on the same origin (`/api` behind the
 * site's reverse proxy) or on a base URL allowed by the page's connection policy.
 */
export class HttpRecordingsSource implements RecordingsSource {
  private csrf = '';

  constructor(private readonly base: string, private readonly fetchImpl: Fetch = (...args) => sessionFetch(...args)) {}

  private async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    let response: Response;
    try {
      response = await this.fetchImpl(this.base + path, {
        credentials: 'include', ...init, signal: AbortSignal.timeout(15000),
        headers: { 'Content-Type': 'application/json', ...(this.csrf ? { 'X-CSRF-Token': this.csrf } : {}), ...(init.headers ?? {}) },
      });
    } catch {
      throw new RecordingsError(t('rec.unreachable'), 0);
    }
    let body: unknown;
    try { body = await response.json(); } catch { body = null; }
    if (!response.ok || body === null || typeof body !== 'object') {
      const message = (body as { error?: string } | null)?.error;
      // A refused sign-in keeps the service's own sentence; an expired session gets a plain invitation.
      // The service speaks French: in another language its sentence becomes a translated one with the status.
      const expired = response.status === 401 && path !== '/line-session';
      throw new RecordingsError(expired ? t('rec.signIn') : !message ? t('rec.unreachable')
        : language() === 'fr' ? message : t('rec.serviceRefused', { status: response.status }), response.status);
    }
    return body as T;
  }

  private identity(me: ServiceMe): RecordingsIdentity {
    this.csrf = me.csrf;
    if (me.user.role !== 'agent' || !me.endpoint) {
      // A supervisor account would show other people's calls: not what this screen is for.
      throw new RecordingsError(t(me.user.role !== 'agent' ? 'rec.notAgent' : 'rec.noTeam'), 403);
    }
    return { name: me.user.name, extension: me.endpoint.extension, alias: me.endpoint.alias || undefined };
  }

  async session() {
    try {
      return this.identity(await this.request<ServiceMe>('/me'));
    } catch (error) {
      if (error instanceof RecordingsError && error.status === 401) return null;
      throw error;
    }
  }

  async openWithLine(username: string, password: string) {
    if (isEmbeddedSession()) {
      const response = await openEmbeddedSession(this.base, username, password);
      if (!response.ok) throw new RecordingsError(t('rec.signIn'), response.status);
    } else await this.request('/line-session', { method: 'POST', body: JSON.stringify({ username, password }) });
    return this.identity(await this.request<ServiceMe>('/me'));
  }

  async signOutOrder() {
    const { order } = await this.request<{ order?: { id?: unknown; mode?: unknown } | null }>('/sign-out-order');
    return order && Number.isSafeInteger(order.id) && (order.mode === 'after' || order.mode === 'now')
      ? { id: order.id as number, mode: order.mode as 'after' | 'now' } : null;
  }

  async signOutDone(id: number) {
    await this.request('/sign-out-order', { method: 'POST', body: JSON.stringify({ done: id }) });
  }

  async signOut() {
    try { await this.request('/logout', { method: 'POST', body: '{}' }); } catch { /* the cookie will expire on its own */ }
    this.csrf = '';
    if (isEmbeddedSession()) clearEmbeddedSession();
  }

  async list(period: Period, page = 1, search?: RecordingSearch, order: AudioOrder = 'recent'): Promise<RecordingsListing> {
    const { from, to } = periodBounds(period);
    const params = new URLSearchParams({ from, to, recorded: '1', page: String(page) });
    if (order !== 'recent') params.set('order', order);
    if (search?.query.trim()) {
      params.set('line_audio', '1');
      params.set('q', search.query.trim());
      if (search.callingCodes.length) params.set('calling', search.callingCodes.join(','));
    }
    const data = await this.request<ServiceDashboard>(`/dashboard?${params}`);
    return { calls: toRecordedCalls(data.journal ?? []), page: data.page ?? 1, pageCount: data.page_count ?? 1,
      truncated: data.recordings_truncated === true || (data.page_count === undefined && data.truncated === true),
      catchingUp: data.journal_caught_up === false, stale: data.journal_fresh === false };
  }


  async history(page = 1, search?: LineSearch): Promise<LineHistory> {
    const { from, to } = periodBounds('quarter');
    const params = new URLSearchParams({ from, to, page: String(page), line_history: '1' });
    if (!search && page === 1) params.set('daily', '1');
    if (search?.query) params.set('q', search.query);
    if (search && search.direction !== 'all') params.set('direction', search.direction);
    if (search?.callingCodes.length) params.set('calling', search.callingCodes.join(','));
    const data = await this.request<ServiceDashboard>(`/dashboard?${params}`);
    const daily = data.daily_stats;
    return { calls: toLineCalls(data.journal ?? []), page: data.page ?? 1, pageCount: data.page_count ?? 1,
      truncated: data.page_count === undefined && data.truncated === true,
      dailyStats: daily && {
        begin: daily.begin * 1000, end: daily.end * 1000, count: daily.count,
        outbound: daily.outbound, outboundAnswered: daily.outbound_answered,
        missed: daily.missed, talkSeconds: daily.talk_seconds,
      },
      catchingUp: data.journal_caught_up === false, stale: data.journal_fresh === false };
  }

  audioUrl(fileId: string, download: boolean) {
    const url = `${this.base}/recordings/${encodeURIComponent(fileId)}/audio${download ? '?download=1' : ''}`;
    if (!isEmbeddedSession()) return url;
    return this.fetchImpl(url, { credentials: 'omit', signal: AbortSignal.timeout(60000) }).then(async response => {
      if (!response.ok) throw new RecordingsError(t('rec.unreachable'), response.status);
      return URL.createObjectURL(await response.blob());
    });
  }
}

/** Fictional recordings for the demonstration: no network, a generated tone as audio. */
export class DemoRecordingsSource implements RecordingsSource {
  private open = false;
  constructor(private readonly now = () => Date.now(), private readonly contacts: () => Contact[] = () => []) {}

  async session() { return this.open ? this.identity() : null; }
  async openWithLine(username: string) { this.open = true; return this.identity(username); }
  async signOut() { this.open = false; }

  private identity(username = 'demo'): RecordingsIdentity {
    return { name: t('rec.demoName'), extension: username || 'demo', alias: t('rec.demoAlias') };
  }

  async list(period: Period, requestedPage = 1, search?: RecordingSearch, order: AudioOrder = 'recent'): Promise<RecordingsListing> {
    const now = this.now();
    const script: Array<[number, string, 'outbound' | 'inbound', number | null]> = [
      [6, '+33100000001', 'outbound', null], [47, '+33100000002', 'inbound', 166], [146, '+2250000000001', 'outbound', 369],
      [175, '+33100000001', 'outbound', 202], [1500, '+212500000001', 'outbound', 431], [2950, '+2250000000001', 'outbound', 512],
      [3100, '+237600000001', 'inbound', 288], [4400, '+41220000001', 'outbound', 75], [9000, '+14165550100', 'outbound', 640],
    ];
    const { from, to } = periodBounds(period, now);
    const text = fold(search?.query.trim() ?? '');
    const compact = customerNumber(text).replace(/[\s().+-]/g, '');
    const numeric = /^[0-9*#]{2,100}$/.test(compact);
    const canonical = compact.startsWith('00') ? compact.slice(2) : /^0[1-9]/.test(compact) ? '33' + compact.slice(1) : compact;
    const contacts = this.contacts().filter(contact => text && !numeric && fold(contact.name).includes(text));
    const calls = script.map(([minutesAgo, number, direction, seconds], index): RecordedCall => {
      const startedAt = now - minutesAgo * 60_000;
      return { id: `demo-audio-${index}`, number, direction, startedAt,
               files: [{ id: `demo-file-${index}`, state: seconds === null ? 'processing' : 'available', durationSeconds: seconds, createdAt: startedAt }] };
    }).filter(call => {
      const day = dayString(call.startedAt);
      if (day < from || day > to) return false;
      if (!text) return true;
      const key = call.number.replace(/^\+|^00/, '');
      return (numeric && (key.includes(compact) || key.includes(canonical)))
        || contacts.some(contact => contact.numbers.some(number => sameNumber(number.value, call.number)))
        || (key.length > 6 && search!.callingCodes.some(code => key.startsWith(code)));
    });
    if (order !== 'recent') {
      const seconds = (call: RecordedCall) => call.files.reduce((sum, file) => sum + (file.durationSeconds ?? 0), 0);
      calls.sort((a, b) => (order === 'audio_desc' ? seconds(b) - seconds(a) : seconds(a) - seconds(b)) || b.startedAt - a.startedAt);
    }
    const pageCount = Math.max(1, Math.ceil(calls.length / 50));
    const page = Math.min(pageCount, Math.max(1, requestedPage));
    return { calls: calls.slice((page - 1) * 50, page * 50), page, pageCount, catchingUp: false, stale: false };
  }


  async history(): Promise<LineHistory> {
    return { calls: [], page: 1, pageCount: 1, truncated: false, catchingUp: false, stale: false };
  }

  audioUrl() {
    return demoToneUrl();
  }
}

/** The demonstration's tone, shared with the fictional voicemail. */
export function recordingsDemoTone(): string { return demoToneUrl(); }

let tone: string | null = null;
/** A 12-second 440 Hz wave, built once; the same file the supervision demonstration plays. */
function demoToneUrl(): string {
  if (tone) return tone;
  const rate = 8000, seconds = 12, samples = rate * seconds;
  const buffer = new ArrayBuffer(44 + samples * 2);
  const view = new DataView(buffer);
  const text = (offset: number, value: string) => { for (let i = 0; i < value.length; i++) view.setUint8(offset + i, value.charCodeAt(i)); };
  text(0, 'RIFF'); view.setUint32(4, 36 + samples * 2, true); text(8, 'WAVE'); text(12, 'fmt ');
  view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true); view.setUint32(24, rate, true);
  view.setUint32(28, rate * 2, true); view.setUint16(32, 2, true); view.setUint16(34, 16, true); text(36, 'data'); view.setUint32(40, samples * 2, true);
  for (let n = 0; n < samples; n++) view.setInt16(44 + n * 2, Math.round(6000 * Math.sin(2 * Math.PI * 440 * n / rate)), true);
  tone = typeof URL !== 'undefined' && 'createObjectURL' in URL ? URL.createObjectURL(new Blob([buffer], { type: 'audio/wav' })) : '';
  return tone;
}
