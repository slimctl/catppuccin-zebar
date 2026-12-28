import BatteryCharging from '@lucide/solid/icons/battery-charging';
import BatteryMedium from '@lucide/solid/icons/battery-medium';
import Cpu from '@lucide/solid/icons/cpu';
import MemoryStick from '@lucide/solid/icons/memory-stick';
import { Show } from 'solid-js';
import type { Output } from '../providers';
import { Network } from './Network';

export function Stats(props: { output: Output }) {
  return (
    <>
      <Show when={props.output.network}>{(network) => <Network network={network()} />}</Show>
      <Show when={props.output.cpu}>
        {(cpu) => (
          <span class="flex items-center gap-1 text-ctp-peach">
            <Cpu size={14} />
            {Math.round(cpu().usage)}%
          </span>
        )}
      </Show>
      <Show when={props.output.memory}>
        {(memory) => (
          <span class="flex items-center gap-1 text-ctp-green">
            <MemoryStick size={14} />
            {Math.round(memory().usage)}%
          </span>
        )}
      </Show>
      <Show when={props.output.battery}>
        {(battery) => (
          <span class="flex items-center gap-1 text-ctp-yellow">
            <Show when={battery().isCharging} fallback={<BatteryMedium size={14} />}>
              <BatteryCharging size={14} />
            </Show>
            {Math.round(battery().chargePercent)}%
          </span>
        )}
      </Show>
    </>
  );
}
