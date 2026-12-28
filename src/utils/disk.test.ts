import { describe, expect, it } from 'vitest';
import { mainDisk } from './disk';

const c = { mountPoint: 'C:\\' };
const d = { mountPoint: 'D:\\' };

describe('mainDisk', () => {
  it('prefers C:', () => {
    expect(mainDisk([d, c])).toBe(c);
  });

  it('falls back to the first drive, if there is one', () => {
    expect(mainDisk([d])).toBe(d);
    expect(mainDisk([])).toBeUndefined();
  });
});
