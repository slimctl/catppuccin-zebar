/** Seconds as m:ss, or h:mm:ss from one hour. */
export function formatTime(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return hours > 0
    ? `${hours}:${String(minutes).padStart(2, '0')}:${seconds}`
    : `${minutes}:${seconds}`;
}

/** Bytes per second in decimal units, such as 12 KB/s or 1.2 MB/s. */
export function formatRate(bytesPerSecond: number) {
  const kilobytes = Math.round(bytesPerSecond / 1000);
  if (kilobytes < 1000) return `${kilobytes} KB/s`;
  return `${(bytesPerSecond / 1_000_000).toFixed(1)} MB/s`;
}

/** A duration in milliseconds as 45m or 2h 15m. */
export function formatDuration(milliseconds: number) {
  const totalMinutes = Math.round(milliseconds / 60_000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
}

/** Bytes as binary gigabytes, the way Windows shows memory. */
export function formatGigabytes(bytes: number) {
  return (bytes / 1024 ** 3).toFixed(1);
}

/** Removes the null characters that Windows can leave at the end of a string. */
export function cleanText(text: string) {
  return text.replaceAll('\0', '');
}
