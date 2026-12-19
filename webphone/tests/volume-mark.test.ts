import { describe, expect, it } from 'vitest';
import { toggledVolume } from '../src/domain/types';

describe('speaker click', () => {
  it('mutes and remembers the level', () => { expect(toggledVolume(70, 0)).toEqual({ volume: 0, before: 70 }); });
  it('restores the level it had before', () => { expect(toggledVolume(0, 70)).toEqual({ volume: 70, before: 70 }); });
  it('comes back to 100 % when the slider was dragged to zero', () => { expect(toggledVolume(0, 0)).toEqual({ volume: 100, before: 0 }); });
  it('keeps an amplified level', () => { expect(toggledVolume(0, 150).volume).toBe(150); });
});
