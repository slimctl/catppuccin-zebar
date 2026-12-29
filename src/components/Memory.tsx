import MemoryStick from '@lucide/solid/icons/memory-stick';
import { createSignal, For, Show } from 'solid-js';
import { isVisible } from '../state/preferences';
import { formatGigabytes } from '../utils/format';
import { usageLevel } from '../utils/warning';
import { topApps } from '../zebar/memory';
import type { Output } from '../zebar/providers';
import { Detail, Panel } from './Panel';
import { Stat, StatIcon } from './ui/Stat';

export function Memory(props: { memory: NonNullable<Output['memory']> }) {
  const [apps, setApps] = createSignal<Awaited<ReturnType<typeof topApps>>>([]);
  const [status, setStatus] = createSignal('Loading…');

  // Only asked when the panel opens, so nothing runs in the background.
  const load = async () => {
    try {
      setApps(await topApps());
      setStatus('');
    } catch (error) {
      console.warn(error);
      setStatus('Cannot list apps');
    }
  };

  return (
    <Panel
      title="Memory"
      onOpen={load}
      icon={
        <StatIcon
          icon={MemoryStick}
          color="text-ctp-green"
          level={usageLevel(props.memory.usage)}
        />
      }
      label={
        <Stat
          icon={MemoryStick}
          name="RAM"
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
      <Show when={apps().length}>
        <div class="flex flex-col gap-2 border-ctp-surface0 border-t pt-2">
          <h3 class="text-ctp-subtext0">Top apps</h3>
          <For each={apps()}>
            {(app) => <Detail label={app.name} value={`${formatGigabytes(app.bytes)} GB`} />}
          </For>
        </div>
      </Show>
      <Show when={status()}>
        <span class="text-ctp-subtext0">{status()}</span>
      </Show>
    </Panel>
  );
}
