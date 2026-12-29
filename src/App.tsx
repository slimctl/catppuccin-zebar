import { Show } from 'solid-js';
import { Battery } from './components/Battery';
import { Bluetooth } from './components/Bluetooth';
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
import { background, city, isVisible, statStyle } from './state/preferences';
import { isShown } from './utils/sources';
import { output } from './zebar/providers';

export function App() {
  applyPreferences();

  return (
    <main
      class={[
        'grid h-(--bar-height,100%) grid-cols-[minmax(max-content,1fr)_auto_minmax(max-content,1fr)] items-center gap-2 whitespace-nowrap px-2 font-medium text-ctp-text text-xs',
        // The window itself is transparent, so without this only the pills show. The line keeps
        // the bar apart from a window of the same color below it.
        { 'border-ctp-surface0 border-b bg-ctp-crust': background() === 'filled' },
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
      {/* The outer div keeps the middle column, even when the pill inside is hidden. */}
      <div>
        <div class="pill gap-3 empty:hidden">
          <Show when={isVisible('date') && output.date}>
            {(date) => <Clock now={date().now} />}
          </Show>
          <Show when={isVisible('weather') && output.weather}>
            {(weather) => (
              <Weather
                weather={weather()}
                city={city()?.name ?? output.ip?.approxCity}
                // Without a chosen city, the same estimate that Zebar makes from the IP address.
                place={
                  city() ??
                  (output.ip
                    ? { latitude: output.ip.approxLatitude, longitude: output.ip.approxLongitude }
                    : undefined)
                }
              />
            )}
          </Show>
        </div>
      </div>
      <div class="flex gap-2 justify-self-end">
        {/* A circle on narrow screens when only the icon or the text label shows. */}
        <div
          class={[
            'pill empty:hidden',
            {
              'max-2xl:w-7 max-2xl:justify-center max-2xl:px-0 max-2xl:[&_button]:px-1':
                statStyle() === 'icons' || !isVisible('wsl.status'),
            },
          ]}
        >
          <Show when={isVisible('wsl')}>
            <Wsl />
          </Show>
        </div>
        {/* System: how the computer is doing. */}
        <div class="pill gap-3 empty:hidden">
          <Show when={isVisible('cpu') && output.cpu}>{(cpu) => <Cpu cpu={cpu()} />}</Show>
          <Show when={isVisible('memory') && output.memory}>
            {(memory) => <Memory memory={memory()} />}
          </Show>
          <Show when={isVisible('disk') && output.disk}>
            {(disk) => <Disk disks={disk().disks} />}
          </Show>
        </div>
        {/* Controls: things you connect or change. */}
        <div class="pill gap-3 empty:hidden">
          <Show when={isShown('network', isVisible) && output.network}>
            {(network) => <Network network={network()} publicIp={output.ip?.address} />}
          </Show>
          <Show when={isVisible('bluetooth')}>
            <Bluetooth />
          </Show>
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
