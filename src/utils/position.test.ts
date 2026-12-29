import { describe, expect, it } from 'vitest';
import { panelRight } from './position';

// A 240 wide panel on a 1000 wide screen.
const right = (itemLeft: number, itemRight: number) => panelRight(itemLeft, itemRight, 240, 1000);

describe('panelRight', () => {
  it('centers the panel under its item', () => {
    // The item's middle is at 500, so the panel ends at 620.
    expect(right(480, 520)).toBe(380);
  });

  it('keeps the panel off the right edge', () => {
    expect(right(960, 980)).toBe(12);
  });

  it('keeps the panel off the left edge', () => {
    expect(right(20, 40)).toBe(1000 - 240 - 12);
  });
});
