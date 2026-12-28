import { createEffect, createSignal, For, onCleanup, Show } from 'solid-js';
import { city, setCity } from '../state/preferences';
import { type City, searchUrl, toResults } from '../utils/location';
import { setWeatherLocation } from '../zebar/providers';
import { MenuOption } from './MenuOption';

// How long typing has to pause before searching.
const TYPING_PAUSE_MS = 500;

/** Picks the city for the weather. Also applies it, so keep it mounted while the bar runs. */
export function CitySearch() {
  const [results, setResults] = createSignal<ReturnType<typeof toResults>>([]);
  const [message, setMessage] = createSignal('');
  let input: HTMLInputElement | undefined;

  createEffect(city, (current) => {
    setWeatherLocation(current);
  });

  let timer: ReturnType<typeof setTimeout> | undefined;
  // Counts searches, so that a slow answer to an older one is ignored.
  let latest = 0;

  // Forgets the waiting or running search and what it showed.
  const reset = () => {
    clearTimeout(timer);
    latest++;
    setResults([]);
    setMessage('');
  };
  onCleanup(() => clearTimeout(timer));

  const search = async () => {
    reset();
    const query = input?.value.trim() ?? '';
    // Open-Meteo finds nothing for a single letter.
    if (query.length < 2) return;

    const id = latest;
    setMessage('Searching…');
    try {
      const response = await fetch(searchUrl(query));
      if (!response.ok) throw new Error(`City search failed: ${response.status}`);
      const found = toResults(await response.json());
      if (id !== latest) return;
      setResults(found);
      setMessage(found.length ? '' : 'No city found');
    } catch (error) {
      console.error(error);
      if (id === latest) setMessage('Search failed');
    }
  };

  const onInput = () => {
    reset();
    timer = setTimeout(search, TYPING_PAUSE_MS);
  };

  // Enter searches without waiting.
  const onSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    search();
  };

  const choose = (next: City | null) => {
    setCity(next);
    reset();
    if (input) input.value = '';
  };

  return (
    <section class="flex flex-col gap-2">
      <h2 class="text-ctp-subtext0">
        Weather city: <span class="text-ctp-text">{city()?.name ?? 'Automatic'}</span>
      </h2>
      <form class="flex gap-1" onSubmit={onSubmit}>
        <input
          ref={(element) => (input = element)}
          class="h-6 min-w-0 flex-1 rounded-full bg-ctp-surface0 px-3 outline-none focus:ring-1 focus:ring-accent"
          placeholder="Search a city"
          aria-label="City"
          onInput={onInput}
        />
        <Show when={city()}>
          <MenuOption active={false} onClick={() => choose(null)}>
            Automatic
          </MenuOption>
        </Show>
      </form>
      <For each={results()}>
        {(result) => (
          <button
            type="button"
            class="cursor-pointer truncate text-left hover:text-accent"
            onClick={() => choose(result.city)}
          >
            {result.label}
          </button>
        )}
      </For>
      <Show when={message()}>
        <p class="text-ctp-subtext0">{message()}</p>
      </Show>
    </section>
  );
}
