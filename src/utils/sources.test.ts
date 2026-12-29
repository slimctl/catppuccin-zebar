import { describe, expect, it } from 'vitest';
import type { Toggle } from './settings';
import { isShown, neededSources } from './sources';

const without =
  (...hidden: Toggle[]) =>
  (key: Toggle) =>
    !hidden.includes(key);

describe('isShown', () => {
  it('treats the network and clock as hidden when all their parts are', () => {
    expect(isShown('date', without('date.day', 'date.time'))).toBe(false);
    expect(isShown('date', without('date.day'))).toBe(true);
    // The others still show their icon.
    expect(isShown('cpu', without('cpu.percent'))).toBe(true);
  });
});

describe('neededSources', () => {
  it('needs everything when nothing is hidden', () => {
    expect(neededSources(without())).toHaveLength(12);
  });

  it('keeps a source while any widget that uses it is shown', () => {
    expect(neededSources(without('workspaces'))).toContain('glazewm');
    expect(neededSources(without('workspaces', 'tiling'))).not.toContain('glazewm');

    expect(neededSources(without('weather'))).toContain('ip');
    expect(neededSources(without('weather', 'network'))).not.toContain('ip');
  });
});
