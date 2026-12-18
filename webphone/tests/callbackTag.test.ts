import { describe, expect, it } from 'vitest';
import { DataStore } from '../src/storage/DataStore';

const call = (dialTarget: string, startedAt: number, tags: string[] = []) => ({
  direction: 'outbound' as const, dialTarget, startedAt, endedAt: startedAt + 5000, outcome: 'answered' as const, tags, note: 'gardée',
});

describe('« À rappeler » once the person is reached', () => {
  it('leaves the earlier calls of that number only, keeps other statuses, notes and numbers', async () => {
    const store = new DataStore();
    await store.open('p', false);
    const now = Date.now() - 60_000;
    const first = store.addCall(call('0033768413182', now + 1000, ['À rappeler']));
    const mixed = store.addCall(call('+33768413182', now + 2000, ['À rappeler', 'Intéressé']));
    const other = store.addCall(call('0033768413199', now + 3000, ['À rappeler']));
    const again = store.addCall(call('0033768413182', now + 4000, ['À rappeler']));

    expect(store.clearCallbackTagsFor('0033768413182', again.id)).toBe(2);
    const byId = (id: string) => store.getSnapshot().calls.find(c => c.id === id)!;
    expect(byId(first.id).tags).toEqual([]);
    expect(byId(first.id).note).toBe('gardée');
    expect(byId(other.id).tags).toEqual(['À rappeler']);
    // The call that has just ended keeps the status the agent gives it.
    expect(byId(again.id).tags).toEqual(['À rappeler']);
    expect(byId(mixed.id).tags).toEqual(['Intéressé']);
    expect(store.clearCallbackTagsFor('0033768413182', again.id)).toBe(0);
  });

  it('cleans, when the data is opened, the calls that were already called back and answered', async () => {
    const now = Date.now() - 60_000;
    const record = (id: string, dialTarget: string, startedAt: number, tags: string[], outcome: 'answered' | 'no-answer' = 'answered') => ({
      id, direction: 'outbound' as const, dialTarget, startedAt, endedAt: startedAt + 5000, outcome, tags, note: 'gardée',
    });
    const seed = {
      schema: 1 as const, contacts: [], callbacks: [], preferences: undefined as never,
      calls: [
        record('old', '0033768413182', now + 1000, ['À rappeler']),
        record('reached', '+33768413182', now + 2000, []),
        record('after', '0033768413182', now + 3000, ['À rappeler']),
        record('missed', '0033768413199', now + 1000, ['À rappeler']),
        record('retry', '0033768413199', now + 2000, [], 'no-answer'),
      ],
    };
    const store = new DataStore();
    await store.open('p', false, seed);
    const tags = (id: string) => store.getSnapshot().calls.find(c => c.id === id)!.tags;
    expect(tags('old')).toEqual([]);
    expect(store.getSnapshot().calls.find(c => c.id === 'old')!.note).toBe('gardée');
    // Marked after the last answered call, or never answered since: still to call back.
    expect(tags('after')).toEqual(['À rappeler']);
    expect(tags('missed')).toEqual(['À rappeler']);
  });
});
