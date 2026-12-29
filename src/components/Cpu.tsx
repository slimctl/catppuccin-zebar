import CpuIcon from '@lucide/solid/icons/cpu';
import { Show } from 'solid-js';
import { isVisible } from '../state/preferences';
import { usageLevel } from '../utils/warning';
import type { Output } from '../zebar/providers';
import { Detail, Panel } from './Panel';
import { Stat, StatIcon } from './ui/Stat';

export function Cpu(props: { cpu: NonNullable<Output['cpu']> }) {
  return (
    <Panel
      title="CPU"
      icon={<StatIcon icon={CpuIcon} color="text-ctp-mauve" level={usageLevel(props.cpu.usage)} />}
      label={
        <Stat
          icon={CpuIcon}
          name="CPU"
          color="text-ctp-mauve"
          level={usageLevel(props.cpu.usage)}
          value={isVisible('cpu.percent') && `${Math.round(props.cpu.usage)}%`}
        />
      }
    >
      <Detail label="Usage" value={`${Math.round(props.cpu.usage)}%`} />
      {/* Zebar reports 0 when it cannot read the speed, as happens on Windows. */}
      <Show when={props.cpu.frequency > 0}>
        <Detail label="Speed" value={`${(props.cpu.frequency / 1000).toFixed(1)} GHz`} />
      </Show>
      <Detail label="Cores" value={String(props.cpu.physicalCoreCount)} />
      <Detail label="Threads" value={String(props.cpu.logicalCoreCount)} />
    </Panel>
  );
}
