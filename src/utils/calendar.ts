/** The days of a date's month for a grid that starts on Monday. Null is an empty cell before the 1st. */
export function monthGrid(date: Date): (number | null)[] {
  const year = date.getFullYear();
  const month = date.getMonth();
  // getDay() counts from Sunday, so shift it to count from Monday.
  const blanks = (new Date(year, month, 1).getDay() + 6) % 7;
  // Day 0 of the next month is the last day of this one.
  const length = new Date(year, month + 1, 0).getDate();

  return [...Array(blanks).fill(null), ...Array.from({ length }, (_, index) => index + 1)];
}
