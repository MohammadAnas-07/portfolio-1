import { describe, expect, it } from 'vitest';
import { countUpValue, shouldCount } from './useCountUp';

describe('count up', () => {
  it('ends on the exact value', () => {
    expect(countUpValue(1362, 1)).toBe(1362);
    expect(countUpValue(1362, null)).toBe(1362);
    expect(countUpValue(1362, 0)).toBe(0);
    expect(countUpValue(1362, 0.5)).toBeLessThan(1362);
  });

  it('shows the final value at once with reduced motion', () => {
    expect(shouldCount(1362, true)).toBe(false);
  });

  it('does not count numbers below 10', () => {
    expect(shouldCount(9, false)).toBe(false);
    expect(shouldCount(10, false)).toBe(true);
  });
});
