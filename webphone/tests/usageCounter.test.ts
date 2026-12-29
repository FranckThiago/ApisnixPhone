import { describe, expect, it, vi } from 'vitest';
import { countUsage, httpUsageReporter, noteFeature, noteFeatures, oncePerDay, setFeatureSink, watchVolume, type UsageAction } from '../src/telephony/usageCounter';
import type { PhoneController } from '../src/telephony/types';
import { DataStore } from '../src/storage/DataStore';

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

describe('listening volume', () => {
  it('reports the settled level only, and only when it changed', () => {
    vi.useFakeTimers();
    try {
      const seen: unknown[] = [];
      const tell = watchVolume((action, value) => seen.push([action, value]), 2000);
      tell(100); vi.advanceTimersByTime(2000);
      tell(110); vi.advanceTimersByTime(500); tell(150); vi.advanceTimersByTime(2000);
      tell(150); tell(160); tell(150); vi.advanceTimersByTime(5000);
      tell(900); vi.advanceTimersByTime(2000);
      expect(seen).toEqual([['volume', 100], ['volume', 150], ['volume', 200]]);
    } finally { vi.useRealTimers(); }
  });
});

describe('functions of the phone', () => {
  it('reports each function once a day, again the next day, and survives a failing reporter', () => {
    const seen: UsageAction[] = [];
    let at = new Date(2026, 11, 29, 10);
    const note = oncePerDay(action => { seen.push(action); if (action === 'bis') throw new Error('down'); }, () => at);
    note('carnet'); note('carnet'); note('bis'); note('bis');
    expect(seen).toEqual(['carnet', 'bis']);
    at = new Date(2026, 11, 30, 8);
    note('carnet');
    expect(seen).toEqual(['carnet', 'bis', 'carnet']);
  });

  it('notes the name of the function only, and passes every order on', () => {
    const seen: unknown[][] = [];
    setFeatureSink((...args) => { seen.push(args); });
    try {
      const calls: unknown[] = [];
      const phone = { setMuted: (on: boolean) => { calls.push(on); }, sendDtmf: (key: string) => { calls.push(key); } } as unknown as PhoneController;
      const store = new DataStore();
      noteFeatures(phone, store);
      phone.setMuted(true); phone.setMuted(false); phone.sendDtmf('5');
      expect(calls).toEqual([true, false, '5']);
      store.scheduleCallback({ number: '0600000000', dueAt: Date.now() + 1000 });
      const contact = store.saveContact({ name: 'Test', numbers: [{ label: 'Mobile', value: '0600000000' }], favorite: false });
      expect(contact.name).toBe('Test');
      expect(store.getSnapshot().callbacks).toHaveLength(1);
      store.updateCall('x', { tags: ['Vente'] }); store.updateCall('x', { note: '  ' }); store.updateCall('x', { note: 'Rappeler' });
      noteFeature('script');
      expect(seen).toEqual([['muet'], ['clavier'], ['rappel'], ['contact'], ['note_appel'], ['script']]);
    } finally { setFeatureSink(() => {}); }
  });
});
