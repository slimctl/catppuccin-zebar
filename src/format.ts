/** Bytes per second in decimal units, such as 12 KB/s or 1.2 MB/s. */
export function formatRate(bytesPerSecond: number) {
  const kilobytes = Math.round(bytesPerSecond / 1000);
  if (kilobytes < 1000) return `${kilobytes} KB/s`;
  return `${(bytesPerSecond / 1_000_000).toFixed(1)} MB/s`;
}
