import { describe, expect, it } from 'vitest';
import { noelSeason } from '../src/app/noel';

describe('Christmas hat', () => {
  it('shows from 1 December to 6 January, then goes away by itself', () => {
    expect(noelSeason(new Date(2026, 10, 30, 23, 59))).toBe(false);
    expect(noelSeason(new Date(2026, 11, 1))).toBe(true);
    expect(noelSeason(new Date(2027, 0, 6, 23, 59))).toBe(true);
    expect(noelSeason(new Date(2027, 0, 7))).toBe(false);
    expect(noelSeason(new Date(2027, 6, 14))).toBe(false);
  });
});
