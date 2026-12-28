/** The drive the bar shows: C: on Windows, otherwise the first one. */
export function mainDisk<T extends { mountPoint: string }>(disks: T[]): T | undefined {
  return disks.find((disk) => disk.mountPoint.startsWith('C:')) ?? disks[0];
}
