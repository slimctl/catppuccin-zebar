import { Show } from 'solid-js';
import { Stats } from './components/Stats';
import { TilingDirection } from './components/TilingDirection';
import { Weather } from './components/Weather';
import { Workspaces } from './components/Workspaces';
import { output } from './providers';

export function App() {
  return (
    <main class="grid h-full grid-cols-[1fr_auto_1fr] items-center gap-2 bg-ctp-crust px-3 font-medium text-ctp-text text-xs">
      <div class="flex gap-2 justify-self-start">
        <Show when={output.glazewm}>{(glazewm) => <Workspaces glazewm={glazewm()} />}</Show>
      </div>
      <div>
        <Show when={output.date}>{(date) => <time class="pill">{date().formatted}</time>}</Show>
      </div>
      <div class="pill gap-3 justify-self-end">
        <Show when={output.glazewm}>{(glazewm) => <TilingDirection glazewm={glazewm()} />}</Show>
        <Show when={output.weather}>
          {(weather) => <Weather weather={weather()} city={output.ip?.approxCity} />}
        </Show>
        <Stats output={output} />
      </div>
    </main>
  );
}
