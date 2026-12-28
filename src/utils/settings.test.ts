import { describe, expect, it } from 'vitest';
import { parseHidden, toggled } from './settings';

describe('parseHidden', () => {
  it('hides nothing by default', () => {
    expect(parseHidden(null)).toEqual([]);
    expect(parseHidden('')).toEqual([]);
  });

  it('keeps known names only', () => {
    expect(parseHidden('cpu,espresso,weather')).toEqual(['weather', 'cpu']);
  });
});

describe('toggled', () => {
  it('hides and shows again', () => {
    expect(toggled([], 'cpu')).toEqual(['cpu']);
    expect(toggled(['cpu'], 'cpu')).toEqual([]);
  });
});
