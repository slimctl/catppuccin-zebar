import { Show } from 'solid-js';
import { Battery } from './components/Battery';
import { Clock } from './components/Clock';
import { Cpu } from './components/Cpu';
import { Disk } from './components/Disk';
import { Keyboard } from './components/Keyboard';
import { Memory } from './components/Memory';
import { Network } from './components/Network';
import { NowPlaying } from './components/NowPlaying';
import { SettingsMenu } from './components/SettingsMenu';
import { TilingDirection } from './components/TilingDirection';
import { Volume } from './components/Volume';
import { Weather } from './components/Weather';
import { Workspaces } from './components/Workspaces';
import { Wsl } from './components/Wsl';
import { applyPreferences } from './state/apply';
import { background, city, isVisible } from './state/preferences';
import { partsOf } from './utils/settings';
import { output } from './zebar/providers';

export function App() {
  applyPreferences();

  // With every part off, the network item would be an empty gap in its pill.
  const hasNetworkParts = () => partsOf('network').some((part) => isVisible(part.key));

  return (
    <main
      class={[
        'grid h-(--bar-height,100%) grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 whitespace-nowrap px-2 font-medium text-ctp-text text-xs',
        // The window itself is transparent, so without this only the pills show.
        { 'bg-ctp-crust': background() === 'filled' },
      ]}
    >
      <div class="flex gap-2 justify-self-start">
        <Show when={isVisible('workspaces') && output.glazewm}>
          {(glazewm) => <Workspaces glazewm={glazewm()} />}
        </Show>
        <Show when={isVisible('tiling') && output.glazewm}>
          {(glazewm) => (
            <div class="pill w-7 justify-center px-0">
              <TilingDirection glazewm={glazewm()} />
            </div>
          )}
        </Show>
        <Show when={isVisible('media') && output.media}>
          {(media) => <NowPlaying media={media()} />}
        </Show>
      </div>
      {/* What you glance at: date, time and weather. */}
      {/* The outer div keeps the middle column, even when the pill inside is hidden. */}
      <div>
        <div class="pill gap-3 empty:hidden">
          <Show when={isVisible('date') && output.date}>
            {(date) => <Clock formatted={date().formatted} now={date().now} />}
          </Show>
          <Show when={isVisible('weather') && output.weather}>
            {(weather) => (
              <Weather weather={weather()} city={city()?.name ?? output.ip?.approxCity} />
            )}
          </Show>
        </div>
      </div>
      <div class="flex gap-2 justify-self-end">
        <div class="pill empty:hidden">
          <Show when={isVisible('wsl')}>
            <Wsl />
          </Show>
        </div>
        {/* Controls. A group disappears when everything in it is hidden. */}
        <div class="pill gap-2.5 empty:hidden">
          <Show when={isVisible('keyboard') && output.keyboard}>
            {(keyboard) => <Keyboard layout={keyboard().layout} />}
          </Show>
          <Show when={isVisible('volume') && output.audio?.defaultPlaybackDevice}>
            {(device) => (
              <Show when={output.audio}>
                {(audio) => <Volume audio={audio()} device={device()} />}
              </Show>
            )}
          </Show>
        </div>
        {/* System */}
        <div class="pill gap-2.5 empty:hidden">
          <Show when={isVisible('network') && hasNetworkParts() && output.network}>
            {(network) => <Network network={network()} publicIp={output.ip?.address} />}
          </Show>
          <Show when={isVisible('cpu') && output.cpu}>{(cpu) => <Cpu cpu={cpu()} />}</Show>
          <Show when={isVisible('memory') && output.memory}>
            {(memory) => <Memory memory={memory()} />}
          </Show>
          <Show when={isVisible('disk') && output.disk}>
            {(disk) => <Disk disks={disk().disks} />}
          </Show>
          <Show when={isVisible('battery') && output.battery}>
            {(battery) => <Battery battery={battery()} />}
          </Show>
        </div>
        <div class="pill w-7 justify-center px-0">
          <SettingsMenu />
        </div>
      </div>
    </main>
  );
}
