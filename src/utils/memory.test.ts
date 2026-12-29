import { describe, expect, it } from 'vitest';
import { parseTopApps } from './memory';

describe('parseTopApps', () => {
  it('reads the apps and their bytes', () => {
    expect(parseTopApps('msedge|500\r\nzebar|40\r\n')).toEqual([
      { name: 'msedge', bytes: 500 },
      { name: 'zebar', bytes: 40 },
    ]);
  });

  it('reads nothing from no output', () => {
    expect(parseTopApps('')).toEqual([]);
  });
});
