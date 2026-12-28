import MemoryStick from '@lucide/solid/icons/memory-stick';
import { Show } from 'solid-js';
import { isVisible } from '../state/preferences';
import { formatGigabytes } from '../utils/format';
import { iconClass, usageLevel, warningClass } from '../utils/warning';
import type { Output } from '../zebar/providers';
import { Detail, HoverPanel } from './HoverPanel';

export function Memory(props: { memory: NonNullable<Output['memory']> }) {
  return (
    <HoverPanel
      title="Memory"
      label={
        <>
          <MemoryStick
            size={14}
            class={iconClass(
              usageLevel(props.memory.usage),
              'text-ctp-green accent-icons:text-accent',
            )}
          />
          <Show when={isVisible('memory.percent')}>
            <span
              class={['min-w-[3ch] tabular-nums', warningClass(usageLevel(props.memory.usage))]}
            >
              {Math.round(props.memory.usage)}%
            </span>
          </Show>
        </>
      }
    >
      <Detail label="Usage" value={`${Math.round(props.memory.usage)}%`} />
      <Detail label="Used" value={`${formatGigabytes(props.memory.usedMemory)} GB`} />
      <Detail label="Free" value={`${formatGigabytes(props.memory.freeMemory)} GB`} />
      <Detail label="Total" value={`${formatGigabytes(props.memory.totalMemory)} GB`} />
      <Detail
        label="Swap"
        value={`${formatGigabytes(props.memory.usedSwap)} / ${formatGigabytes(props.memory.totalSwap)} GB`}
      />
    </HoverPanel>
  );
}
