import { describe, expect, it } from 'vitest';
import { parseDiskUsed, parseList, parseMemory } from './wsl';

describe('parseList', () => {
  it('reads one name per line, with Windows line endings', () => {
    expect(parseList('Ubuntu-26.04\r\ndocker-desktop\r\n\0')).toEqual([
      'Ubuntu-26.04',
      'docker-desktop',
    ]);
    expect(parseList('')).toEqual([]);
  });
});

describe('parseMemory', () => {
  it('counts what is not available as used', () => {
    const meminfo = 'MemTotal:       8000 kB\nMemFree:  1000 kB\nMemAvailable:   6000 kB\n';

    expect(parseMemory(meminfo)).toEqual({ used: 2000 * 1024, total: 8000 * 1024 });
  });

  it('gives nothing for unexpected output', () => {
    expect(parseMemory('cat: not found')).toBeNull();
  });
});

describe('parseDiskUsed', () => {
  it('reads the used column', () => {
    const df = 'Filesystem 1B-blocks Used Available Use% Mounted on\n/dev/sdd 100 40 60 40% /\n';

    expect(parseDiskUsed(df)).toBe(40);
    expect(parseDiskUsed('')).toBeNull();
  });
});
