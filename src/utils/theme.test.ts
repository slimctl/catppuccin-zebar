import { describe, expect, it } from 'vitest';
import {
  DEFAULT_ACCENT,
  DEFAULT_FLAVOR,
  parseAccent,
  parseBackground,
  parseFlavor,
  parseIconColors,
  parseStatStyle,
} from './theme';

describe('parseFlavor', () => {
  it('accepts a known flavor', () => {
    expect(parseFlavor('latte')).toBe('latte');
  });

  it('falls back to the default', () => {
    expect(parseFlavor(null)).toBe(DEFAULT_FLAVOR);
    expect(parseFlavor('espresso')).toBe(DEFAULT_FLAVOR);
  });
});

describe('parseAccent', () => {
  it('accepts a known accent and falls back to the default', () => {
    expect(parseAccent('peach')).toBe('peach');
    expect(parseAccent('espresso')).toBe(DEFAULT_ACCENT);
  });
});

describe('parseBackground', () => {
  it('accepts transparent and is filled by default', () => {
    expect(parseBackground('transparent')).toBe('transparent');
    expect(parseBackground(null)).toBe('filled');
  });
});

describe('parseStatStyle', () => {
  it('accepts text and shows icons by default', () => {
    expect(parseStatStyle('text')).toBe('text');
    expect(parseStatStyle(null)).toBe('icons');
  });
});

describe('parseIconColors', () => {
  it('accepts accent and is colorful by default', () => {
    expect(parseIconColors('accent')).toBe('accent');
    expect(parseIconColors(null)).toBe('colorful');
  });
});
