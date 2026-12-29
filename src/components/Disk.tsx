import HardDrive from '@lucide/solid/icons/hard-drive';
import { For, Show } from 'solid-js';
import { isVisible } from '../state/preferences';
import { mainDisk } from '../utils/disk';
import { formatGigabytes } from '../utils/format';
import { diskLevel } from '../utils/warning';
import type { Output } from '../zebar/providers';
import { Detail, HoverPanel } from './HoverPanel';
import { Stat } from './ui/Stat';

type Drive = NonNullable<Output['disk']>['disks'][number];

const level = (drive: Drive) => diskLevel(drive.availableSpace.bytes, drive.totalSpace.bytes);
const free = (drive: Drive) => `${formatGigabytes(drive.availableSpace.bytes)} GB`;

export function Disk(props: { disks: Drive[] }) {
  return (
    <Show when={mainDisk(props.disks)}>
      {(main) => (
        <HoverPanel
          title="Disk space"
          label={
            <Stat
              icon={HardDrive}
              color="text-ctp-teal"
              level={level(main())}
              value={isVisible('disk.free') && free(main())}
            />
          }
        >
          <For each={props.disks}>
            {(drive) => (
              <Detail
                label={drive.mountPoint.replace(/\\$/, '')}
                value={`${free(drive)} free of ${formatGigabytes(drive.totalSpace.bytes)} GB`}
              />
            )}
          </For>
        </HoverPanel>
      )}
    </Show>
  );
}
