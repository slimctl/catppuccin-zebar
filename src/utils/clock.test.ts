import { describe, expect, it } from 'vitest';
import { formatDate, formatTime } from './clock';

// Tuesday 1 September 2026, in local time.
const at = (hours: number, minutes: number) => new Date(2026, 8, 1, hours, minutes);

describe('formatDate', () => {
  const date = at(10, 0);

  it('fills in each code', () => {
    expect(formatDate(date, 'D DD M MM')).toBe('1 01 9 09');
    expect(formatDate(date, 'ddd dddd')).toBe('Tue Tuesday');
    expect(formatDate(date, 'MMM MMMM')).toBe('Sep September');
    expect(formatDate(date, 'YY YYYY')).toBe('26 2026');
  });

  it('keeps what is not a code', () => {
    expect(formatDate(date, 'DD/MM/YYYY')).toBe('01/09/2026');
    expect(formatDate(date, 'ddd, D. MMM')).toBe('Tue, 1. Sep');
  });

  it('uses the default for an empty format', () => {
    expect(formatDate(date, '  ')).toBe('Tue 1 Sep');
  });
});

describe('formatTime', () => {
  const time = (hours: number, minutes: number, format: string) =>
    formatTime(at(hours, minutes), format);

  it('writes a 24 hour clock', () => {
    expect(time(0, 5, 'HH:mm')).toBe('00:05');
    expect(time(9, 5, 'H.mm:ss')).toBe('9.05:00');
  });

  it('writes a 12 hour clock', () => {
    expect(time(0, 5, 'h:mm A')).toBe('12:05 AM');
    expect(time(12, 0, 'hh:mm a')).toBe('12:00 pm');
    expect(time(14, 30, 'h:mm A')).toBe('2:30 PM');
  });

  it('uses the default for an empty format', () => {
    expect(time(14, 30, '')).toBe('14:30');
  });
});
