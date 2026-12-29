export const DEFAULT_DATE_FORMAT = 'ddd D MMM';
export const DEFAULT_TIME_FORMAT = 'HH:mm';

const twoDigits = (value: number) => String(value).padStart(2, '0');

// The pattern lists longer codes first, so that MMM is not read as MM.
const fill = (format: string, pattern: RegExp, codes: Record<string, string>) =>
  format.replace(pattern, (code) => codes[code] ?? code);

/**
 * Fills in the codes of a typed format, such as 'ddd D MMM' for 'Tue 1 Sep'. Other text stays as it
 * is. An empty format gives the default one.
 */
export function formatDate(date: Date, format: string): string {
  const name = (options: Intl.DateTimeFormatOptions) => date.toLocaleDateString('en-US', options);
  return fill(format.trim() || DEFAULT_DATE_FORMAT, /YYYY|YY|MMMM|MMM|MM|M|dddd|ddd|DD|D/g, {
    YYYY: String(date.getFullYear()),
    YY: twoDigits(date.getFullYear() % 100),
    MMMM: name({ month: 'long' }),
    MMM: name({ month: 'short' }),
    MM: twoDigits(date.getMonth() + 1),
    M: String(date.getMonth() + 1),
    dddd: name({ weekday: 'long' }),
    ddd: name({ weekday: 'short' }),
    DD: twoDigits(date.getDate()),
    D: String(date.getDate()),
  });
}

/** As formatDate, for a time: 'h:mm A' gives '2:30 PM'. */
export function formatTime(date: Date, format: string): string {
  const hours = date.getHours();
  const half = hours % 12 || 12;
  return fill(format.trim() || DEFAULT_TIME_FORMAT, /HH|H|hh|h|mm|ss|A|a/g, {
    HH: twoDigits(hours),
    H: String(hours),
    hh: twoDigits(half),
    h: String(half),
    mm: twoDigits(date.getMinutes()),
    ss: twoDigits(date.getSeconds()),
    A: hours < 12 ? 'AM' : 'PM',
    a: hours < 12 ? 'am' : 'pm',
  });
}
