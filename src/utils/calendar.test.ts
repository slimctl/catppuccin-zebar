import { describe, expect, it } from 'vitest';
import { monthGrid } from './calendar';

describe('monthGrid', () => {
  it('puts the 1st under its weekday', () => {
    // 1 December 2026 is a Tuesday.
    const grid = monthGrid(new Date(2026, 11, 29));

    expect(grid.slice(0, 3)).toEqual([null, 1, 2]);
    expect(grid.at(-1)).toBe(31);
  });

  it('gives a month starting on Sunday six empty cells', () => {
    expect(monthGrid(new Date(2026, 1, 1)).indexOf(1)).toBe(6);
  });

  it('knows leap years', () => {
    expect(monthGrid(new Date(2028, 1, 1)).at(-1)).toBe(29);
  });
});
