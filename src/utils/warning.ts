// When an icon and its number change color to get attention. Warm colors are kept for this.
export type Level = 'warning' | 'critical' | null;

/** For CPU and memory use. */
export const usageLevel = (percent: number): Level => (percent > 90 ? 'warning' : null);

export function diskLevel(freeBytes: number, totalBytes: number): Level {
  const share = freeBytes / totalBytes;
  if (share < 0.05) return 'critical';
  return share < 0.1 ? 'warning' : null;
}

export function batteryLevel(percent: number, onPower: boolean): Level {
  if (onPower || percent >= 20) return null;
  return percent < 10 ? 'critical' : 'warning';
}

/** The warning color, or nothing when all is well. */
export function warningClass(level: Level): string {
  if (level === 'critical') return 'text-ctp-red';
  return level === 'warning' ? 'text-ctp-yellow' : '';
}

/** For icons, which have an everyday color of their own. */
export const iconClass = (level: Level, everyday: string) => warningClass(level) || everyday;
