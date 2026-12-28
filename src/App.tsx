import { Show } from 'solid-js';
import { NowPlaying } from './components/NowPlaying';
import { SettingsMenu } from './components/SettingsMenu';
import { Stats } from './components/Stats';
import { TilingDirection } from './components/TilingDirection';
import { Volume } from './components/Volume';
import { Weather } from './components/Weather';
import { Workspaces } from './components/Workspaces';
import { background, city, isVisible } from './state/preferences';
import { output } from './zebar/providers';

export function App() {
  return (
    <main
      class={[
        'grid h-(--bar-height,100%) grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 whitespace-nowrap px-3 font-medium text-ctp-text text-xs',
        // The window itself is transparent, so without this only the pills show.
        { 'bg-ctp-crust': background() === 'filled' },
      ]}
    >
      <div class="flex gap-2 justify-self-start">
        <Show when={isVisible('workspaces') && output.glazewm}>
          {(glazewm) => <Workspaces glazewm={glazewm()} />}
        </Show>
        <Show when={isVisible('media') && output.media}>
          {(media) => <NowPlaying media={media()} />}
        </Show>
      </div>
      <div>
        <Show
          when={
            isVisible('date') && (isVisible('date.day') || isVisible('date.time')) && output.date
          }
        >
          {(date) => {
            // The provider's format puts two spaces between the date and the time.
            const parts = () => date().formatted.split('  ');
            return (
              <time class="pill">
                <Show when={isVisible('date.day')}>
                  <span>{parts()[0]}</span>
                </Show>
                <Show when={isVisible('date.time')}>
                  <span>{parts()[1]}</span>
                </Show>
              </time>
            );
          }}
        </Show>
      </div>
      <div class="pill gap-3 justify-self-end">
        <Show when={isVisible('tiling') && output.glazewm}>
          {(glazewm) => <TilingDirection glazewm={glazewm()} />}
        </Show>
        <Show when={isVisible('weather') && output.weather}>
          {(weather) => (
            <Weather weather={weather()} city={city()?.name ?? output.ip?.approxCity} />
          )}
        </Show>
        <Show when={isVisible('volume') && output.audio?.defaultPlaybackDevice}>
          {(device) => (
            <Show when={output.audio}>
              {(audio) => <Volume audio={audio()} device={device()} />}
            </Show>
          )}
        </Show>
        <Stats output={output} />
        <SettingsMenu />
      </div>
    </main>
  );
}
