import { describe, expect, it } from 'vitest';
import { CALLBACK_TAG, callbackTags, chooseTag, matchLocalCall, type CallRecord } from '../src/domain/types';

const call = (over: Partial<CallRecord>): CallRecord => ({ id: 'x', direction: 'outbound', dialTarget: '+33768413182', startedAt: 1_000_000, endedAt: 1_005_000, outcome: 'answered', tags: [], ...over });

describe('one status per call', () => {
  it('replaces the previous status and clears it when chosen again', () => {
    expect(chooseTag([], 'Intéressé')).toEqual(['Intéressé']);
    expect(chooseTag(['Intéressé'], 'Rendez-vous')).toEqual(['Rendez-vous']);
    expect(chooseTag(['Rendez-vous'], 'Rendez-vous')).toEqual([]);
    expect(chooseTag(['Intéressé', 'Messagerie'], 'Pas intéressé')).toEqual(['Pas intéressé']);
  });
  it('lets a callback mark the call only when no status was chosen', () => {
    expect(callbackTags([])).toEqual([CALLBACK_TAG]);
    expect(callbackTags(['Rendez-vous'])).toBeNull();
  });
});

describe('agent notes on the line history', () => {
  const local = [call({ id: 'far', startedAt: 1_000_000 - 300_000, note: 'old' }), call({ id: 'near', startedAt: 1_000_000 + 4_000, note: 'Rappeler lundi' }), call({ id: 'in', direction: 'inbound' })];
  it('finds the same call whatever the number prefix', () => {
    expect(matchLocalCall(local, { direction: 'outbound', number: '0033768413182', startedAt: 1_000_000 })?.id).toBe('near');
  });
  it('ignores another direction, another number or a call too far in time', () => {
    expect(matchLocalCall([local[2]!], { direction: 'outbound', number: '0033768413182', startedAt: 1_000_000 })).toBeUndefined();
    expect(matchLocalCall(local, { direction: 'outbound', number: '0033768413100', startedAt: 1_000_000 })).toBeUndefined();
    expect(matchLocalCall(local, { direction: 'outbound', number: '0033768413182', startedAt: 2_000_000 })).toBeUndefined();
    expect(matchLocalCall(local, { direction: 'outbound', number: '', startedAt: 1_000_000 })).toBeUndefined();
  });
});
