import { describe, expect, it } from 'vitest';
import { calendarDays, calendarGrid, callbacksByDay, groupCallbacks, callbackAlert, callbackAlerts, isUrgentCallback, parseCallbackMoment, quickOptions, toLocalInput } from '../src/domain/callbacks';
import { DataStore } from '../src/storage/DataStore';

describe('callbacks', () => {
  it('lays out Monday-first calendars across leap years and year boundaries', () => {
    const february = calendarDays('2028-02');
    expect(february[0]).toBeNull();
    expect(february[1]).toBe('2028-02-01');
    expect(february.filter(Boolean)).toHaveLength(29);
    expect(calendarDays('2027-02').filter(Boolean)).toHaveLength(28);
    expect(calendarDays('2026-03')).toHaveLength(42);
    expect(calendarDays('2027-01')[4]).toBe('2027-01-01');
    expect(calendarDays('2026-13')).toEqual([]);
  });

  it('keeps the selected local minute and rejects normalized or incomplete dates', () => {
    const stamp = parseCallbackMoment('2026-12-31', '23:59');
    expect(stamp).toBe(new Date(2026, 11, 31, 23, 59).getTime());
    expect(toLocalInput(stamp)).toBe('2026-12-31T23:59');
    expect(Number.isNaN(parseCallbackMoment('2026-02-30', '09:00'))).toBe(true);
    expect(Number.isNaN(parseCallbackMoment('2026-12-31', '24:00'))).toBe(true);
    expect(Number.isNaN(parseCallbackMoment('', '09:00'))).toBe(true);
    expect(Number.isNaN(parseCallbackMoment('2026-12-31', '09:'))).toBe(true);
  });

  it('offers sensible delays in the future', () => {
    const tuesdayMorning = new Date(2026, 8, 22, 10, 30).getTime();
    const options = quickOptions(tuesdayMorning);
    expect(options.map(option => option.label)).toEqual(['Dans 15 min', 'Dans 1 h', 'Cet après-midi 14 h', 'Demain 9 h', 'Lundi 9 h']);
    expect(options.every(option => option.at > tuesdayMorning)).toBe(true);
    expect(new Date(options[4]!.at).getDay()).toBe(1);
    const sundayEvening = new Date(2026, 8, 27, 19, 0).getTime();
    expect(quickOptions(sundayEvening).map(option => option.label)).toEqual(['Dans 15 min', 'Dans 1 h', 'Demain 9 h']);
    expect(toLocalInput(tuesdayMorning)).toBe('2026-09-22T10:30');
  });

  it('sorts into overdue, today, upcoming and done, and closes them once the person is reached', async () => {
    const store = new DataStore();
    await store.open('p', false);
    const now = new Date(2026, 8, 22, 10, 0).getTime();
    store.scheduleCallback({ number: '+33 1 00 00 00 01', dueAt: now - 60_000, name: 'Camille' });
    store.scheduleCallback({ number: '+33 1 00 00 00 01', dueAt: now + 3_600_000 });
    store.scheduleCallback({ number: '0612345678', dueAt: now + 30 * 3_600_000 });
    let groups = groupCallbacks(store.getSnapshot().callbacks, now);
    expect([groups.overdue.length, groups.today.length, groups.upcoming.length, groups.done.length]).toEqual([1, 1, 1, 0]);
    expect(store.completeCallbacksFor('+33100000001', now)).toBe(2);
    expect(store.completeCallbacksFor('+33100000001', now)).toBe(0);
    groups = groupCallbacks(store.getSnapshot().callbacks, now);
    expect([groups.overdue.length, groups.today.length, groups.upcoming.length, groups.done.length]).toEqual([0, 0, 1, 2]);
    const later = groups.upcoming[0]!;
    store.updateCallback(later.id, { number: '0033199000000', name: 'Edited', note: undefined });
    expect(store.getSnapshot().callbacks.find(item => item.id === later.id)).toMatchObject({ number: '0033199000000', name: 'Edited', dueAt: later.dueAt });
    store.updateCallback(later.id, { dueAt: now - 1 });
    expect(groupCallbacks(store.getSnapshot().callbacks, now).overdue).toHaveLength(1);
    store.removeCallback(later.id);
    expect(store.getSnapshot().callbacks).toHaveLength(2);
  });
});

describe('isUrgentCallback', () => {
  const now = Date.UTC(2026, 10, 27, 14, 0);
  it('flags a callback due within five minutes or already late', () => {
    expect(isUrgentCallback({ dueAt: now + 5 * 60_000 }, now)).toBe(true);
    expect(isUrgentCallback({ dueAt: now - 60_000 }, now)).toBe(true);
    expect(isUrgentCallback({ dueAt: now + 6 * 60_000 }, now)).toBe(false);
  });
  it('never flags a callback already done', () => {
    expect(isUrgentCallback({ dueAt: now - 60_000, doneAt: now }, now)).toBe(false);
  });
});

describe('callbacksByDay', () => {
  it('groups what is left to do by local day, in time order, across midnight', () => {
    const at = (value: string) => new Date(value).getTime();
    const entry = (id: string, when: string, doneAt?: number) => ({ id, number: '1', dueAt: at(when), createdAt: 0, doneAt });
    const days = callbacksByDay([entry('late', '2026-11-30T23:59'), entry('next', '2026-12-01T00:00'), entry('early', '2026-11-30T08:00'), entry('done', '2026-11-30T09:00', 1)]);
    expect([...days].map(([day, list]) => [day, list.map(item => item.id)])).toEqual([['2026-11-30', ['early', 'late']], ['2026-12-01', ['next']]]);
  });
});

describe('calendarGrid', () => {
  it('always shows six Monday-first weeks with the neighbouring days', () => {
    const grid = calendarGrid('2026-11');
    expect([grid.length, grid[0], grid[6], grid[35], grid.at(-1)]).toEqual([42, '2026-10-26', '2026-11-01', '2026-11-30', '2026-12-06']);
    expect(calendarGrid('2027-02')[0]).toBe('2027-02-01');
    expect(new Set(calendarGrid('2026-03')).size).toBe(42);
    expect(calendarGrid('x')).toEqual([]);
  });
});

describe('callback alerts, same rule as the agent screen', () => {
  const now = 1_800_000_000_000;
  it('is yellow in the five minutes before the time and red once it has passed', () => {
    expect(callbackAlert({ dueAt: now + 6 * 60_000 }, now)).toBe('');
    expect(callbackAlert({ dueAt: now + 5 * 60_000 }, now)).toBe('soon');
    expect(callbackAlert({ dueAt: now }, now)).toBe('late');
    expect(callbackAlert({ dueAt: now - 60_000, doneAt: now }, now)).toBe('');
  });
  it('counts the late ones first: red hides yellow', () => {
    expect(callbackAlerts([{ dueAt: now + 60_000 }, { dueAt: now + 120_000 }], now)).toMatchObject({ tone: 'soon', count: 2 });
    expect(callbackAlerts([{ dueAt: now + 60_000 }, { dueAt: now - 1 }], now)).toMatchObject({ tone: 'late', count: 1 });
    expect(callbackAlerts([{ dueAt: now + 3_600_000 }], now)).toMatchObject({ tone: '', count: 0 });
  });
});
