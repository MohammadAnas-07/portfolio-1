import { describe, expect, it } from 'vitest';
import { glyphs, shouldRoll } from './odometer';

const chars = (value: number) => glyphs(value).map((g) => g.char);
const targets = (value: number) => glyphs(value).map((g) => g.roll && g.roll.target % 10);

describe('odometer', () => {
  it('splits a number into digit columns and static separators', () => {
    expect(chars(5)).toEqual(['5']);
    expect(chars(10)).toEqual(['1', '0']);
    expect(chars(0)).toEqual(['0']);
    expect(chars(1362)).toEqual(['1', ',', '3', '6', '2']);
    expect(glyphs(1362)[1]?.roll).toBeUndefined();
  });

  it('lands each strip exactly on its digit', () => {
    expect(targets(1362)).toEqual([1, undefined, 3, 6, 2]);
    expect(targets(0)).toEqual([0]);
  });

  it('stops left to right and spins further columns more turns', () => {
    const rolls = glyphs(1362).flatMap((g) => g.roll ?? []);
    expect(rolls.map((r) => r.turns)).toEqual([1, 2, 2, 3]);
    expect(rolls.map((r) => r.seconds)).toEqual(
      [...rolls.map((r) => r.seconds)].sort((a, b) => a - b),
    );
    expect(rolls[0]?.seconds).toBeCloseTo(1.1);
  });

  it('does not roll numbers below 10', () => {
    expect(shouldRoll(9, false)).toBe(false);
    expect(shouldRoll(10, false)).toBe(true);
  });

  it('shows the final value at once with reduced motion', () => {
    expect(shouldRoll(1362, true)).toBe(false);
  });
});
