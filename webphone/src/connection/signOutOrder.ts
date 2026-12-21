/**
 * Remote sign-out (Franck, 21 December 2026): a supervisor asks from the supervision, this phone reads the order for its
 * own line every ten seconds, on screen or not, and signs itself out. « now » hangs up first; « after » waits for the end
 * of the call and of its wrap-up card, one minute at most, so the tag and the note can be saved.
 */
import type { PhoneController, PhoneSnapshot } from '../telephony/types';

export interface SignOutOrder { id: number; mode: 'after' | 'now' }

export const WRAP_UP_LIMIT = 60_000;

/** Nothing left to finish: no call, or an ended one whose wrap-up card has been on screen long enough. */
export function callsAreOver(snapshot: Pick<PhoneSnapshot, 'call' | 'otherCall'>, now: number): boolean {
  const over = (call: PhoneSnapshot['call'] | undefined) => !call || (call.phase === 'ended' && now - (call.endedAt ?? 0) >= WRAP_UP_LIMIT);
  return over(snapshot.call) && over(snapshot.otherCall);
}

const onCall = (snapshot: Pick<PhoneSnapshot, 'call' | 'otherCall'>) =>
  [snapshot.call, snapshot.otherCall].some(call => call && call.phase !== 'ended');

export function watchSignOut({ load, done, phone, announce, signOut, every = 10_000, now = Date.now }: {
  load(): Promise<SignOutOrder | null>;
  done(id: number): Promise<unknown>;
  phone: Pick<PhoneController, 'getSnapshot' | 'subscribe' | 'hangup' | 'hangupAll'>;
  /** Said once, when the sign-out waits for the end of the call. */
  announce(): void;
  signOut(): void;
  every?: number;
  now?(): number;
}) {
  let stopped = false, pending = false, held: SignOutOrder | null = null, leaving = false;
  const leave = async (order: SignOutOrder) => {
    if (leaving || stopped) return;
    leaving = true;
    if (onCall(phone.getSnapshot())) { if (phone.hangupAll) phone.hangupAll(); else phone.hangup(); }
    // The supervision is told first: the sign-out closes this line's session there. It never waits for the answer long.
    await Promise.race([done(order.id).catch(() => undefined), new Promise(resolve => setTimeout(resolve, 2500))]);
    if (!stopped) signOut();
  };
  const check = () => { if (held && !leaving && (held.mode === 'now' || callsAreOver(phone.getSnapshot(), now()))) void leave(held); };
  const tick = async () => {
    if (stopped || leaving) return;
    if (!pending) {
      pending = true;
      try {
        const order = await load();
        if (stopped) return;
        if (order && order.id !== held?.id) {
          held = order;
          if (order.mode === 'after' && !callsAreOver(phone.getSnapshot(), now())) announce();
        }
      } catch { /* A short network cut: the order is still there next time. */ }
      finally { pending = false; }
    }
    check();
  };
  const timer = setInterval(() => { void tick(); }, every);
  const unsubscribe = phone.subscribe(check);
  void tick();
  return () => { stopped = true; clearInterval(timer); unsubscribe(); };
}

const REMOTE_KEY = 'apisnix.remoteSignOut';
/** Across the reload that follows: the sign-in page says who closed the session. */
export function markRemoteSignOut() { try { sessionStorage.setItem(REMOTE_KEY, '1'); } catch { /* private mode: the usual sentence */ } }
export function takeRemoteSignOut(): boolean {
  try {
    const marked = sessionStorage.getItem(REMOTE_KEY) === '1';
    sessionStorage.removeItem(REMOTE_KEY);
    return marked;
  } catch { return false; }
}
