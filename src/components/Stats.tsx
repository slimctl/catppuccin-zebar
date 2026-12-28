import BatteryCharging from '@lucide/solid/icons/battery-charging';
import BatteryMedium from '@lucide/solid/icons/battery-medium';
import Cpu from '@lucide/solid/icons/cpu';
import MemoryStick from '@lucide/solid/icons/memory-stick';
import Plug from '@lucide/solid/icons/plug';
import { Show } from 'solid-js';
import { isVisible } from '../state/preferences';
import { formatDuration, formatGigabytes } from '../utils/format';
import type { Output } from '../zebar/providers';
import { Detail, HoverPanel } from './HoverPanel';
import { Network } from './Network';

type Battery = NonNullable<Output['battery']>;

function batteryStatus(battery: Battery) {
  const { isCharging, timeTillEmpty, timeTillFull } = battery;
  const time = isCharging
    ? timeTillFull && `${formatDuration(timeTillFull)} until full`
    : timeTillEmpty && `${formatDuration(timeTillEmpty)} left`;

  // On Windows, 'full' means on mains power and not charging, at any charge level.
  return battery.state === 'full' ? 'Plugged in' : time || battery.state;
}

export function Stats(props: { output: Output }) {
  return (
    <>
      <Show when={isVisible('network') && props.output.network}>
        {(network) => <Network network={network()} publicIp={props.output.ip?.address} />}
      </Show>
      <Show when={isVisible('cpu') && props.output.cpu}>
        {(cpu) => (
          <HoverPanel
            title="CPU"
            class="text-ctp-peach"
            label={
              <>
                <Cpu size={14} />
                <Show when={isVisible('cpu.percent')}>
                  <span class="min-w-[3ch] tabular-nums">{Math.round(cpu().usage)}%</span>
                </Show>
              </>
            }
          >
            <Detail label="Usage" value={`${Math.round(cpu().usage)}%`} />
            {/* Zebar reports 0 when it cannot read the speed, as happens on Windows. */}
            <Show when={cpu().frequency > 0}>
              <Detail label="Speed" value={`${(cpu().frequency / 1000).toFixed(1)} GHz`} />
            </Show>
            <Detail label="Cores" value={String(cpu().physicalCoreCount)} />
            <Detail label="Threads" value={String(cpu().logicalCoreCount)} />
          </HoverPanel>
        )}
      </Show>
      <Show when={isVisible('memory') && props.output.memory}>
        {(memory) => (
          <HoverPanel
            title="Memory"
            class="text-ctp-green"
            label={
              <>
                <MemoryStick size={14} />
                <Show when={isVisible('memory.percent')}>
                  <span class="min-w-[3ch] tabular-nums">{Math.round(memory().usage)}%</span>
                </Show>
              </>
            }
          >
            <Detail label="Usage" value={`${Math.round(memory().usage)}%`} />
            <Detail label="Used" value={`${formatGigabytes(memory().usedMemory)} GB`} />
            <Detail label="Free" value={`${formatGigabytes(memory().freeMemory)} GB`} />
            <Detail label="Total" value={`${formatGigabytes(memory().totalMemory)} GB`} />
            <Detail
              label="Swap"
              value={`${formatGigabytes(memory().usedSwap)} / ${formatGigabytes(memory().totalSwap)} GB`}
            />
          </HoverPanel>
        )}
      </Show>
      <Show when={isVisible('battery') && props.output.battery}>
        {(battery) => (
          <HoverPanel
            title="Battery"
            class="text-ctp-yellow"
            label={
              <>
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
                <Show when={isVisible('battery.percent')}>
                  <span class="min-w-[3ch] tabular-nums">
                    {Math.round(battery().chargePercent)}%
                  </span>
                </Show>
              </>
            }
          >
            <Detail label="Status" value={batteryStatus(battery())} />
            <Detail label="Health" value={`${Math.round(battery().healthPercent)}%`} />
          </HoverPanel>
        )}
      </Show>
    </>
  );
}
