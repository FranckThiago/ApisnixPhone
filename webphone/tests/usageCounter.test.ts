import { describe, expect, it, vi } from 'vitest';
import { countUsage, httpUsageReporter, type UsageAction } from '../src/telephony/usageCounter';
import type { PhoneController } from '../src/telephony/types';

function fakePhone(phase: string, holdPending = false) {
  const calls: unknown[] = [];
  const phone = {
    getSnapshot: () => ({ call: { phase, holdPending } }),
    setHeld: (held: boolean) => { calls.push(['setHeld', held]); },
    transfer: async (extension: string) => { if (extension === 'bad') throw new Error('refused'); calls.push(['transfer', extension]); },
    callSecond: async () => { calls.push(['callSecond']); },
    completeTransfer: async () => { calls.push(['completeTransfer']); },
  } as unknown as PhoneController;
  return { phone, calls };
}

describe('usage counter', () => {
  it('counts a hold or a resume only when the conversation changes side, and always passes the order on', () => {
    const seen: UsageAction[] = [];
    const active = fakePhone('active');
    countUsage(active.phone, a => seen.push(a));
    active.phone.setHeld(true); active.phone.setHeld(false);
    expect(seen).toEqual(['attente']);
    expect(active.calls).toEqual([['setHeld', true], ['setHeld', false]]);
    const held = fakePhone('held');
    countUsage(held.phone, a => seen.push(a));
    held.phone.setHeld(false);
    const pending = fakePhone('active', true);
    countUsage(pending.phone, a => seen.push(a));
    pending.phone.setHeld(true);
    expect(seen).toEqual(['attente', 'reprise']);
  });

  it('counts transfers once accepted, never a refused one, and leaves absent functions absent', async () => {
    const seen: UsageAction[] = [];
    const { phone, calls } = fakePhone('active');
    countUsage(phone, a => seen.push(a));
    await phone.transfer!('7004'); await phone.callSecond!('7005', '7005'); await phone.completeTransfer!();
    await expect(phone.transfer!('bad')).rejects.toThrow('refused');
    expect(seen).toEqual(['transfert', 'consultation', 'transfert_accompagne']);
    expect(calls).toEqual([['transfer', '7004'], ['callSecond'], ['completeTransfer']]);
    expect(phone.startConference).toBeUndefined();
  });

  it('a failing reporter never breaks the phone', async () => {
    const { phone, calls } = fakePhone('active');
    countUsage(phone, () => { throw new Error('down'); });
    phone.setHeld(true); await phone.transfer!('7004');
    expect(calls).toHaveLength(2);
  });

  it('posts the gesture with the session token, and stays silent without one or on failure', async () => {
    const fetchImpl = vi.fn(async (url: RequestInfo | URL) => new Response(String(url).endsWith('/me') ? '{"csrf":"tok"}' : '{"ok":true}'));
    httpUsageReporter('/api', fetchImpl as unknown as typeof fetch)('attente');
    await vi.waitFor(() => expect(fetchImpl).toHaveBeenCalledTimes(2));
    const [url, init] = fetchImpl.mock.calls[1] as unknown as [string, RequestInit];
    expect(url).toBe('/api/phone-usage');
    expect(init.body).toBe('{"action":"attente"}');
    expect((init.headers as Record<string, string>)['X-CSRF-Token']).toBe('tok');
    const refused = vi.fn(async () => new Response('', { status: 401 }));
    httpUsageReporter('/api', refused as unknown as typeof fetch)('reprise');
    await vi.waitFor(() => expect(refused).toHaveBeenCalledTimes(1));
    const broken = vi.fn(async () => { throw new Error('offline'); });
    expect(() => httpUsageReporter('/api', broken as unknown as typeof fetch)('reprise')).not.toThrow();
  });
});
