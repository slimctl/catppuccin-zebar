import BatteryCharging from '@lucide/solid/icons/battery-charging';
import BatteryMedium from '@lucide/solid/icons/battery-medium';
import Cpu from '@lucide/solid/icons/cpu';
import MemoryStick from '@lucide/solid/icons/memory-stick';
import Plug from '@lucide/solid/icons/plug';
import { Show } from 'solid-js';
import { isVisible } from '../state/preferences';
import { formatDuration, formatGigabytes } from '../utils/format';
import type { Output } from '../zebar/providers';
import { HoverDetails } from './HoverDetails';
import { Network } from './Network';

function batteryDetails(battery: NonNullable<Output['battery']>) {
  const { isCharging, timeTillEmpty, timeTillFull, healthPercent } = battery;
  const time = isCharging
    ? timeTillFull && `${formatDuration(timeTillFull)} until full`
    : timeTillEmpty && `${formatDuration(timeTillEmpty)} left`;

  // On Windows, 'full' means on mains power and not charging, at any charge level.
  const status = battery.state === 'full' ? 'Plugged in, not charging' : time || battery.state;

  return [status, `Health ${Math.round(healthPercent)}%`].join(' · ');
}

export function Stats(props: { output: Output }) {
  return (
    <>
      <Show when={props.output.network}>{(network) => <Network network={network()} />}</Show>
      <Show when={isVisible('cpu') && props.output.cpu}>
        {(cpu) => (
          <span class="group flex items-center gap-1 text-ctp-peach">
            <HoverDetails
              text={`${(cpu().frequency / 1000).toFixed(1)} GHz · ${cpu().physicalCoreCount} cores · ${cpu().logicalCoreCount} threads`}
            />
            <Cpu size={14} />
            <span class="min-w-[3ch] tabular-nums">{Math.round(cpu().usage)}%</span>
          </span>
        )}
      </Show>
      <Show when={isVisible('memory') && props.output.memory}>
        {(memory) => (
          <span class="group flex items-center gap-1 text-ctp-green">
            <HoverDetails
              text={`${formatGigabytes(memory().usedMemory)} of ${formatGigabytes(memory().totalMemory)} GB used`}
            />
            <MemoryStick size={14} />
            <span class="min-w-[3ch] tabular-nums">{Math.round(memory().usage)}%</span>
          </span>
        )}
      </Show>
      <Show when={isVisible('battery') && props.output.battery}>
        {(battery) => (
          <span class="group flex items-center gap-1 text-ctp-yellow">
            <HoverDetails text={batteryDetails(battery())} />
            <Show
              when={battery().isCharging}
              fallback={
                <Show when={battery().state === 'full'} fallback={<BatteryMedium size={14} />}>
                  <Plug size={14} />
                </Show>
              }
            >
              <BatteryCharging size={14} />
            </Show>
            <span class="min-w-[3ch] tabular-nums">{Math.round(battery().chargePercent)}%</span>
          </span>
        )}
      </Show>
    </>
  );
}
