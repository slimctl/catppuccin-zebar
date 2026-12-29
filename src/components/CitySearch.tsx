import { createSignal, For, onCleanup } from 'solid-js';
import { city, setCity } from '../state/preferences';
import { type City, searchUrl, toResults } from '../utils/location';
import { ResultButton } from './ui/ResultButton';
import { SearchBox } from './ui/SearchBox';

// How long typing has to pause before searching.
const TYPING_PAUSE_MS = 500;

/** Picks the city for the weather. */
export function CitySearch() {
  const [results, setResults] = createSignal<ReturnType<typeof toResults>>([]);
  const [message, setMessage] = createSignal('');
  const [query, setQuery] = createSignal('');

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
    const name = query().trim();
    // Open-Meteo finds nothing for a single letter.
    if (name.length < 2) return;

    const id = latest;
    setMessage('Searching…');
    try {
      const response = await fetch(searchUrl(name));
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

  const onQuery = (next: string) => {
    setQuery(next);
    reset();
    timer = setTimeout(search, TYPING_PAUSE_MS);
  };

  const choose = (next: City | null) => {
    setCity(next);
    reset();
    setQuery('');
  };

  return (
    <SearchBox
      title={
        <>
          Weather city: <span class="text-ctp-text">{city()?.name ?? 'Automatic'}</span>
        </>
      }
      placeholder="Search a city"
      query={query()}
      onQuery={onQuery}
      // Enter searches without waiting.
      onSubmit={search}
      onReset={city() ? () => choose(null) : undefined}
      resetLabel="Automatic"
      message={message()}
    >
      <For each={results()}>
        {(result) => (
          <ResultButton onClick={() => choose(result.city)}>{result.label}</ResultButton>
        )}
      </For>
    </SearchBox>
  );
}
