import { cleanText } from './format';

/** Distribution names from `wsl --list --quiet`, one per line. */
export function parseList(output: string): string[] {
  return cleanText(output)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

/** Used and total bytes from /proc/meminfo, which counts in kB. */
export function parseMemory(meminfo: string) {
  const bytes = (key: string) =>
    Number(meminfo.match(new RegExp(`^${key}:\\s+(\\d+)`, 'm'))?.[1]) * 1024;
  const total = bytes('MemTotal');
  const used = total - bytes('MemAvailable');
  return Number.isFinite(used) ? { used, total } : null;
}

/** Used bytes from `df -B1 /`: the third column of the second line. */
export function parseDiskUsed(df: string): number | null {
  const used = Number(df.trim().split('\n')[1]?.trim().split(/\s+/)[2]);
  return Number.isFinite(used) ? used : null;
}
