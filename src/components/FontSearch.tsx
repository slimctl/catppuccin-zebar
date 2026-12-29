import { createSignal, For } from 'solid-js';
import { font, setFont } from '../state/preferences';
import { fontStack, matchFonts } from '../utils/fonts';
import { listFonts } from '../zebar/fonts';
import { ResultButton } from './ui/ResultButton';
import { SearchBox } from './ui/SearchBox';

/** Picks one of the fonts installed in Windows. */
export function FontSearch() {
  const [fonts, setFonts] = createSignal<string[]>([]);
  const [query, setQuery] = createSignal('');
  const [status, setStatus] = createSignal<'idle' | 'loading' | 'ready' | 'failed'>('idle');
  const results = () => matchFonts(fonts(), query());

  // Asked only when you start searching, and only once.
  const load = async () => {
    if (status() === 'loading' || status() === 'ready') return;
    setStatus('loading');
    try {
      setFonts(await listFonts());
      setStatus('ready');
    } catch (error) {
      console.error(error);
      setStatus('failed');
    }
  };

  const choose = (next: string) => {
    setFont(next);
    setQuery('');
  };

  const message = () => {
    if (status() === 'failed') return 'Cannot read the fonts';
    if (!query().trim()) return '';
    if (status() === 'loading') return 'Loading fonts…';
    return status() === 'ready' && !results().length ? 'No font found' : '';
  };

  return (
    <SearchBox
      title={
        <>
          Font: <span class="text-ctp-text">{font() || 'System'}</span>
        </>
      }
      placeholder="Search a font"
      query={query()}
      onQuery={setQuery}
      onFocus={load}
      onReset={font() ? () => choose('') : undefined}
      resetLabel="System"
      message={message()}
    >
      <For each={results()}>
        {(name) => (
          <ResultButton style={{ 'font-family': fontStack(name) }} onClick={() => choose(name)}>
            {name}
          </ResultButton>
        )}
      </For>
    </SearchBox>
  );
}
