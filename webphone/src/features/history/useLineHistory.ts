import { useCallback, useEffect, useRef, useState } from 'react';
import { EMPTY_HISTORY, watchLineHistory } from '../../recordings/lineHistory';
import { matchingServerOutcome } from '../../telephony/serverCallOutcome';
import type { CallSnapshot, PhoneController } from '../../telephony/types';
import type { RecordingsSource } from '../../recordings/types';

export function useLineHistory(source: RecordingsSource, enabled: boolean, connection: string) {
  const [state, setState] = useState(EMPTY_HISTORY);
  const feed = useRef<ReturnType<typeof watchLineHistory> | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const active = watchLineHistory(source, setState, document, window);
    feed.current = active;
    return () => { active.stop(); feed.current = null; };
  }, [source, enabled, connection]);
  const refresh = useCallback(() => { void feed.current?.refresh(); }, []);
  return { ...(enabled ? state : EMPTY_HISTORY), refresh };
}

/** Reuse the existing first page, with three bounded refreshes only for an unexplained 480. */
export function useServerCallOutcome(phone: PhoneController, call: CallSnapshot | null, state: ReturnType<typeof useLineHistory>, enabled: boolean) {
  const { refresh, history, error } = state;
  const pending = enabled && call?.phase === 'ended' && call.awaitingServerOutcome;
  const id = pending ? call.id : undefined;
  useEffect(() => {
    if (!id) return;
    const timers = [1000, 4000, 10000].map(delay => setTimeout(refresh, delay));
    return () => timers.forEach(clearTimeout);
  }, [id, refresh]);
  useEffect(() => {
    if (!pending || !call || !history || history.stale || error) return;
    const outcome = matchingServerOutcome(call, history.calls);
    if (outcome) phone.confirmFailure?.(call.id, outcome);
  }, [phone, call, pending, history, error]);
}

/**
 * A call that has just ended belongs in the journal at once: the server writes it at hang-up, but the feed only
 * polled once a minute, so the line appeared seconds to a minute late (Franck, 19 December 2026). Two bounded
 * refreshes: right after the hang-up, then once more in case the server was a moment behind.
 */
export function useRefreshAfterCall(call: CallSnapshot | null, refresh: () => void, enabled: boolean) {
  const id = enabled && call?.phase === 'ended' ? call.id : undefined;
  useEffect(() => {
    if (!id) return;
    const timers = [600, 3000].map(delay => setTimeout(refresh, delay));
    return () => timers.forEach(clearTimeout);
  }, [id, refresh]);
}
