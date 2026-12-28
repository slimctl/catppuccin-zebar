import HardDrive from '@lucide/solid/icons/hard-drive';
import { For, Show } from 'solid-js';
import { isVisible } from '../state/preferences';
import { mainDisk } from '../utils/disk';
import { formatGigabytes } from '../utils/format';
import { diskLevel, iconClass, warningClass } from '../utils/warning';
import type { Output } from '../zebar/providers';
import { Detail, HoverPanel } from './HoverPanel';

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
            <>
              <HardDrive
                size={14}
                class={iconClass(level(main()), 'text-ctp-teal accent-icons:text-accent')}
              />
              <Show when={isVisible('disk.free')}>
                <span class={['tabular-nums', warningClass(level(main()))]}>{free(main())}</span>
              </Show>
            </>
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
