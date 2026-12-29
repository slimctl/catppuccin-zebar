import { createSignal, For, Show } from 'solid-js';
import { font, setFont } from '../state/preferences';
import { fontStack, matchFonts } from '../utils/fonts';
import { listFonts } from '../zebar/fonts';
import { MenuOption } from './MenuOption';
import { ResultButton } from './ui/ResultButton';
import { Section } from './ui/Section';
import { TextInput } from './ui/TextInput';

/** Picks one of the fonts installed in Windows. */
export function FontSearch() {
  const [fonts, setFonts] = createSignal<string[]>([]);
  const [query, setQuery] = createSignal('');
  const [status, setStatus] = createSignal<'idle' | 'loading' | 'ready' | 'failed'>('idle');
  const results = () => matchFonts(fonts(), query());
  let input: HTMLInputElement | undefined;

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
    if (input) input.value = '';
  };

  const message = () => {
    if (status() === 'failed') return 'Cannot read the fonts';
    if (!query().trim()) return '';
    if (status() === 'loading') return 'Loading fonts…';
    return status() === 'ready' && !results().length ? 'No font found' : '';
  };

  return (
    <Section
      title={
        <>
          Font: <span class="text-ctp-text">{font() || 'System'}</span>
        </>
      }
    >
      <div class="flex gap-1">
        <TextInput
          ref={(element) => (input = element)}
          placeholder="Search a font"
          onFocus={load}
          onInput={(event) => setQuery(event.currentTarget.value)}
        />
        <Show when={font()}>
          <MenuOption active={false} onClick={() => choose('')}>
            System
          </MenuOption>
        </Show>
      </div>
      <For each={results()}>
        {(name) => (
          <ResultButton style={{ 'font-family': fontStack(name) }} onClick={() => choose(name)}>
            {name}
          </ResultButton>
        )}
      </For>
      <Show when={message()}>
        <p class="text-ctp-subtext0">{message()}</p>
      </Show>
    </Section>
  );
}
