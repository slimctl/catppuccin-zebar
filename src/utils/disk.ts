export function mainDisk<T extends { mountPoint: string }>(disks: T[]): T | undefined {
  return disks.find((disk) => disk.mountPoint.startsWith('C:')) ?? disks[0];
}
