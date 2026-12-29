import MemoryStick from '@lucide/solid/icons/memory-stick';
import { isVisible } from '../state/preferences';
import { formatGigabytes } from '../utils/format';
import { usageLevel } from '../utils/warning';
import type { Output } from '../zebar/providers';
import { Detail, HoverPanel } from './HoverPanel';
import { Stat } from './ui/Stat';

export function Memory(props: { memory: NonNullable<Output['memory']> }) {
  return (
    <HoverPanel
      title="Memory"
      label={
        <Stat
          icon={MemoryStick}
          color="text-ctp-green"
          level={usageLevel(props.memory.usage)}
          value={isVisible('memory.percent') && `${Math.round(props.memory.usage)}%`}
        />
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
