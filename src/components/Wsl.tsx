import Terminal from '@lucide/solid/icons/terminal';
import { createSignal, For, onCleanup, Show } from 'solid-js';
import { isVisible, statStyle } from '../state/preferences';
import { formatGigabytes } from '../utils/format';
import { distroUsage, listDistros, openTerminal } from '../zebar/wsl';
import { Detail, Panel } from './Panel';
import { ActionButton } from './ui/ActionButton';
import { Named } from './ui/Stat';

const REFRESH_MS = 30_000;

type Distro = Awaited<ReturnType<typeof listDistros>>[number];
type Usage = Awaited<ReturnType<typeof distroUsage>>;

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

  const open = (name: string) =>
    openTerminal(name).catch((error) => console.error('Cannot open a terminal:', error));

  const memory = (name: string) => {
    const value = usage()[name]?.memory;
    return value ? `${formatGigabytes(value.used)} / ${formatGigabytes(value.total)} GB` : '…';
  };
  const disk = (name: string) => {
    const used = usage()[name]?.diskUsed;
    return used == null ? '…' : `${formatGigabytes(used)} GB`;
  };

  const color = () =>
    running().length ? 'text-ctp-sapphire accent-icons:text-accent' : 'text-ctp-overlay1';
  const BarIcon = () => <Terminal size={14} class={color()} />;
  const Status = () => (
    <Show when={isVisible('wsl.status')}>
      {/* Next to the icon, a narrow screen has no room for the name, which the panel shows too.
          Under the text label it takes no room of its own. */}
      <span class={['max-w-24 truncate', { 'hidden 2xl:inline': statStyle() === 'icons' }]}>
        {status()}
      </span>
    </Show>
  );

  return (
    <Show when={distros().length > 0}>
      <Panel
        title="WSL"
        icon={<BarIcon />}
        onOpen={loadUsage}
        label={
          <Show
            when={statStyle() === 'text'}
            fallback={
              <>
                <BarIcon />
                <Status />
              </>
            }
          >
            <Named name="WSL" color={color()}>
              <Status />
            </Named>
          </Show>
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
              {/* Opening a stopped distribution starts it. */}
              <ActionButton onClick={() => open(distro.name)}>Open terminal</ActionButton>
            </>
          )}
        </For>
      </Panel>
    </Show>
  );
}
