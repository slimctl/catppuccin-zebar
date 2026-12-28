import { describe, expect, it } from 'vitest';
import { cleanText, formatDuration, formatGigabytes, formatRate, formatTime } from './format';

describe('formatTime', () => {
  it('shows minutes and padded seconds', () => {
    expect(formatTime(5)).toBe('0:05');
    expect(formatTime(225)).toBe('3:45');
    expect(formatTime(3599)).toBe('59:59');
  });

  it('adds hours from one hour', () => {
    expect(formatTime(3600)).toBe('1:00:00');
    expect(formatTime(10805)).toBe('3:00:05');
  });
});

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

describe('formatDuration', () => {
  it('shows minutes, then hours and minutes', () => {
    expect(formatDuration(45 * 60_000)).toBe('45m');
    expect(formatDuration(135 * 60_000)).toBe('2h 15m');
  });
});

describe('formatGigabytes', () => {
  it('uses binary gigabytes with one decimal', () => {
    expect(formatGigabytes(16 * 1024 ** 3)).toBe('16.0');
  });
});

describe('cleanText', () => {
  // Windows ends some strings with a null character, which shows up as a box.
  it('removes null characters', () => {
    expect(cleanText('en-US\0')).toBe('en-US');
    expect(cleanText('nl-BE')).toBe('nl-BE');
  });
});
