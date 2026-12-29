import { describe, expect, it } from 'vitest';
import { fontStack, matchFonts, parseFonts } from './fonts';

const FONTS = ['Cascadia Code', 'Hack Nerd Font', 'JetBrainsMono NF', 'Segoe UI'];

describe('parseFonts', () => {
  it('sorts the names and drops blanks and repeats', () => {
    expect(parseFonts('Segoe UI\r\nArial\r\n\r\nArial\r\n')).toEqual(['Arial', 'Segoe UI']);
  });
});

describe('matchFonts', () => {
  it('ignores case and word order', () => {
    expect(matchFonts(FONTS, 'nf jetbrains')).toEqual(['JetBrainsMono NF']);
  });

  it('gives nothing for an empty search and no more than the limit', () => {
    expect(matchFonts(FONTS, ' ')).toEqual([]);
    expect(matchFonts(FONTS, 'a', 2)).toHaveLength(2);
  });
});

describe('fontStack', () => {
  it('quotes the name and keeps a fallback', () => {
    expect(fontStack('Hack Nerd Font')).toBe(
      '"Hack Nerd Font", ui-sans-serif, system-ui, sans-serif',
    );
  });

  it('uses JetBrains Mono when no font was chosen', () => {
    expect(fontStack('')).toBe(
      '"JetBrainsMono NF", "JetBrainsMono Nerd Font", ui-sans-serif, system-ui, sans-serif',
    );
  });
});
