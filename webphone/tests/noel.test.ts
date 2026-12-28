import { describe, expect, it } from 'vitest';
import { newYearToWish, noelSeason } from '../src/app/noel';

describe('Christmas hat', () => {
  it('shows from 1 December to 10 January, then goes away by itself', () => {
    expect(noelSeason(new Date(2026, 10, 30, 23, 59))).toBe(false);
    expect(noelSeason(new Date(2026, 11, 1))).toBe(true);
    expect(noelSeason(new Date(2027, 0, 10, 23, 59))).toBe(true);
    expect(noelSeason(new Date(2027, 0, 11))).toBe(false);
    expect(noelSeason(new Date(2027, 6, 14))).toBe(false);
  });

  it('wishes the right year from 28 December to 30 January', () => {
    expect(newYearToWish(new Date(2026, 11, 27, 23, 59))).toBeNull();
    expect(newYearToWish(new Date(2026, 11, 28))).toBe(2027);
    expect(newYearToWish(new Date(2027, 0, 1))).toBe(2027);
    expect(newYearToWish(new Date(2027, 0, 30, 23, 59))).toBe(2027);
    expect(newYearToWish(new Date(2027, 0, 31))).toBeNull();
  });
});
