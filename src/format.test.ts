import { describe, expect, it } from 'vitest';
import { formatRate } from './format';

describe('formatRate', () => {
  it('shows kilobytes below one megabyte', () => {
    expect(formatRate(0)).toBe('0 KB/s');
    expect(formatRate(12_400)).toBe('12 KB/s');
  });

  it('switches to megabytes, never showing 1000 KB/s', () => {
    expect(formatRate(999_600)).toBe('1.0 MB/s');
    expect(formatRate(1_250_000)).toBe('1.3 MB/s');
  });
});
