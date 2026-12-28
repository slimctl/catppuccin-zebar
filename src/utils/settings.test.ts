import { describe, expect, it } from 'vitest';
import { parseHidden, partsOf, toggled } from './settings';

describe('parseHidden', () => {
  it('hides nothing by default', () => {
    expect(parseHidden(null)).toEqual([]);
    expect(parseHidden('')).toEqual([]);
  });

  it('keeps known names only', () => {
    expect(parseHidden('cpu,espresso,weather')).toEqual(['weather', 'cpu']);
  });
});

describe('parts', () => {
  it('are named after their widget', () => {
    expect(partsOf('media')).toContainEqual({ key: 'media.time', label: 'Time' });
    expect(partsOf('tiling')).toEqual([]);
  });

  it('are saved and hidden separately from the widget', () => {
    expect(parseHidden('media.time,media.espresso')).toEqual(['media.time']);
  });
});

describe('toggled', () => {
  it('hides and shows again', () => {
    expect(toggled([], 'cpu')).toEqual(['cpu']);
    expect(toggled(['cpu'], 'cpu')).toEqual([]);
  });
});
