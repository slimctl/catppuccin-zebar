import CpuIcon from '@lucide/solid/icons/cpu';
import { Show } from 'solid-js';
import { isVisible } from '../state/preferences';
import { iconClass, usageLevel, warningClass } from '../utils/warning';
import type { Output } from '../zebar/providers';
import { Detail, HoverPanel } from './HoverPanel';

export function Cpu(props: { cpu: NonNullable<Output['cpu']> }) {
  return (
    <HoverPanel
      title="CPU"
      label={
        <>
          <CpuIcon
            size={14}
            class={iconClass(
              usageLevel(props.cpu.usage),
              'text-ctp-sapphire accent-icons:text-accent',
            )}
          />
          <Show when={isVisible('cpu.percent')}>
            <span class={['min-w-[3ch] tabular-nums', warningClass(usageLevel(props.cpu.usage))]}>
              {Math.round(props.cpu.usage)}%
            </span>
          </Show>
        </>
      }
    >
      <Detail label="Usage" value={`${Math.round(props.cpu.usage)}%`} />
      {/* Zebar reports 0 when it cannot read the speed, as happens on Windows. */}
      <Show when={props.cpu.frequency > 0}>
        <Detail label="Speed" value={`${(props.cpu.frequency / 1000).toFixed(1)} GHz`} />
      </Show>
      <Detail label="Cores" value={String(props.cpu.physicalCoreCount)} />
      <Detail label="Threads" value={String(props.cpu.logicalCoreCount)} />
    </HoverPanel>
  );
}
