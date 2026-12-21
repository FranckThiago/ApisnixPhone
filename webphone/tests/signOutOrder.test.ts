import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { callsAreOver, markRemoteSignOut, takeRemoteSignOut, watchSignOut, type SignOutOrder } from '../src/connection/signOutOrder';
import type { CallSnapshot, PhoneSnapshot } from '../src/telephony/types';

const call = (phase: CallSnapshot['phase'], endedAt?: number) => ({ id: 'c', phase, endedAt }) as CallSnapshot;

function line(first?: CallSnapshot) {
  let snapshot = { call: first ?? null } as unknown as PhoneSnapshot;
  const listeners = new Set<() => void>();
  return {
    getSnapshot: () => snapshot, hangup: vi.fn(), hangupAll: undefined,
    subscribe: (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; },
    set(next?: CallSnapshot) { snapshot = { call: next ?? null } as unknown as PhoneSnapshot; listeners.forEach(listener => listener()); },
  };
}

describe('remote sign-out', () => {
  beforeEach(() => { vi.useFakeTimers(); });
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

  const start = (phone: ReturnType<typeof line>, orders: Array<SignOutOrder | null>) => {
    const spies = { done: vi.fn(async () => undefined), announce: vi.fn(), signOut: vi.fn() };
    const load = vi.fn(async () => (orders.length > 1 ? orders.shift()! : orders[0]!));
    const stop = watchSignOut({ load, phone, ...spies });
    return { ...spies, load, stop };
  };

  it('does nothing without an order', async () => {
    const watch = start(line(), [null]);
    await vi.advanceTimersByTimeAsync(60_000);
    expect(watch.load.mock.calls.length).toBeGreaterThanOrEqual(6);
    expect(watch.signOut).not.toHaveBeenCalled();
    watch.stop();
  });

  it('signs an idle phone out at once, after telling the supervision', async () => {
    const phone = line();
    const watch = start(phone, [{ id: 7, mode: 'after' }]);
    await vi.advanceTimersByTimeAsync(10);
    expect(watch.done).toHaveBeenCalledWith(7);
    expect(watch.signOut).toHaveBeenCalledTimes(1);
    expect(watch.announce).not.toHaveBeenCalled();
    expect(phone.hangup).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(30_000);
    expect(watch.signOut).toHaveBeenCalledTimes(1);
  });

  it('« after » lets the call and its wrap-up finish, and never cuts them', async () => {
    const phone = line(call('active'));
    const watch = start(phone, [{ id: 1, mode: 'after' }]);
    await vi.advanceTimersByTimeAsync(120_000);
    expect(watch.announce).toHaveBeenCalledTimes(1);
    expect(watch.signOut).not.toHaveBeenCalled();
    phone.set(call('ended', Date.now()));
    await vi.advanceTimersByTimeAsync(20_000);
    expect(watch.signOut).not.toHaveBeenCalled();
    phone.set(undefined);   // « Terminer »
    await vi.advanceTimersByTimeAsync(10);
    expect(watch.signOut).toHaveBeenCalledTimes(1);
    expect(phone.hangup).not.toHaveBeenCalled();
  });

  it('« after » does not wait for a forgotten wrap-up card more than a minute', async () => {
    const phone = line(call('ended', Date.now()));
    const watch = start(phone, [{ id: 1, mode: 'after' }]);
    await vi.advanceTimersByTimeAsync(50_000);
    expect(watch.signOut).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(20_000);
    expect(watch.signOut).toHaveBeenCalledTimes(1);
  });

  it('« now » hangs up, even when « after » was already waiting', async () => {
    const phone = line(call('active'));
    const watch = start(phone, [{ id: 1, mode: 'after' }, { id: 2, mode: 'now' }]);
    await vi.advanceTimersByTimeAsync(10);
    expect(phone.hangup).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(10_000);
    expect(phone.hangup).toHaveBeenCalledTimes(1);
    expect(watch.done).toHaveBeenCalledWith(2);
    expect(watch.signOut).toHaveBeenCalledTimes(1);
  });

  it('signs out even if the supervision no longer answers, and survives a network cut', async () => {
    const phone = line();
    const signOut = vi.fn();
    let tries = 0;
    watchSignOut({ phone, signOut, announce: () => undefined, done: () => new Promise(() => undefined),
      load: async () => { if (++tries < 3) throw new Error('offline'); return { id: 3, mode: 'now' as const }; } });
    await vi.advanceTimersByTimeAsync(20_000 + 2600);
    expect(signOut).toHaveBeenCalledTimes(1);
  });

  it('stops with the session', async () => {
    const watch = start(line(), [null, { id: 1, mode: 'now' }]);
    await vi.advanceTimersByTimeAsync(10);
    watch.stop();
    await vi.advanceTimersByTimeAsync(60_000);
    expect(watch.signOut).not.toHaveBeenCalled();
  });

  it('looks at the held call too', () => {
    expect(callsAreOver({ call: null, otherCall: call('held') }, 0)).toBe(false);
  });

  it('says once, after the reload, who closed the session', () => {
    const kept = new Map<string, string>();
    vi.stubGlobal('sessionStorage', { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => kept.set(k, v), removeItem: (k: string) => kept.delete(k) });
    expect(takeRemoteSignOut()).toBe(false);
    markRemoteSignOut();
    expect(takeRemoteSignOut()).toBe(true);
    expect(takeRemoteSignOut()).toBe(false);
  });
});
