import Terminal from '@lucide/solid/icons/terminal';
import { createSignal, For, onCleanup, Show } from 'solid-js';
import { isVisible } from '../state/preferences';
import { formatGigabytes } from '../utils/format';
import { distroUsage, listDistros } from '../zebar/wsl';
import { Detail, HoverPanel } from './HoverPanel';

const REFRESH_MS = 30_000;

type Distro = Awaited<ReturnType<typeof listDistros>>[number];
type Usage = Awaited<ReturnType<typeof distroUsage>>;

/** Which WSL distributions run. Shows nothing without WSL, or without permission to ask. */
export function Wsl() {
  const [distros, setDistros] = createSignal<Distro[]>([]);
  const [usage, setUsage] = createSignal<Record<string, Usage>>({});
  const running = () => distros().filter((distro) => distro.running);

  const refresh = async () => {
    try {
      setDistros(await listDistros());
    } catch (error) {
      console.warn('Cannot read WSL:', error);
    }
  };
  refresh();
  const timer = setInterval(refresh, REFRESH_MS);
  onCleanup(() => clearInterval(timer));

  // Only asked when the panel opens, so that the bar never keeps WSL awake by itself.
  const loadUsage = async () => {
    await refresh();
    try {
      const entries = await Promise.all(
        running().map(async ({ name }) => [name, await distroUsage(name)] as const),
      );
      setUsage(Object.fromEntries(entries));
    } catch (error) {
      console.warn('Cannot read WSL:', error);
    }
  };

  const status = () => {
    const [first, ...others] = running();
    if (!first) return 'Off';
    return others.length ? `${others.length + 1} running` : first.name;
  };

  const memory = (name: string) => {
    const value = usage()[name]?.memory;
    return value ? `${formatGigabytes(value.used)} / ${formatGigabytes(value.total)} GB` : '…';
  };
  const disk = (name: string) => {
    const used = usage()[name]?.diskUsed;
    return used == null ? '…' : `${formatGigabytes(used)} GB`;
  };

  return (
    <Show when={distros().length > 0}>
      <HoverPanel
        title="WSL"
        onOpen={loadUsage}
        label={
          <>
            <Terminal
              size={14}
              class={
                running().length
                  ? 'text-ctp-sapphire accent-icons:text-accent'
                  : 'text-ctp-overlay1'
              }
            />
            <Show when={isVisible('wsl.status')}>
              <span class="max-w-24 truncate">{status()}</span>
            </Show>
          </>
        }
      >
        <For each={distros()}>
          {(distro) => (
            <>
              <Detail label={distro.name} value={distro.running ? 'Running' : 'Stopped'} />
              <Show when={distro.running}>
                <Detail label="Memory" value={memory(distro.name)} />
                <Detail label="Disk used" value={disk(distro.name)} />
              </Show>
            </>
          )}
        </For>
      </HoverPanel>
    </Show>
  );
}
