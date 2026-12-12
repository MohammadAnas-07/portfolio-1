export const numberFormat = new Intl.NumberFormat('en-IN');

/** Small numbers read fine as they are; reduced motion gets no rolling at all. */
export const shouldRoll = (value: number, reducedMotion: boolean) => value >= 10 && !reducedMotion;

export type Glyph = {
  char: string;
  /** Only digits roll; separators (the commas) stay static. */
  roll?: {
    /** Index of the final digit in the 0-9 strip, repeated `turns` extra times. */
    target: number;
    turns: number;
    seconds: number;
  };
};

/**
 * One glyph per character of the formatted number. Columns stop one after
 * another from left to right, and the ones further right spin more turns (1 to 3).
 */
export function glyphs(value: number): Glyph[] {
  const chars = [...numberFormat.format(value)];
  const last = Math.max(chars.filter((c) => c !== ',').length - 1, 1);
  let column = 0;
  return chars.map((char) => {
    if (char === ',') return { char };
    const turns = 1 + Math.round((2 * column) / last);
    const seconds = 1.1 + 0.18 * column;
    column += 1;
    return { char, roll: { target: turns * 10 + Number(char), turns, seconds } };
  });
}
