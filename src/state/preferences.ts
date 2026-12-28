// Saved choices. localStorage is shared by all monitors' bars, and its event keeps them in sync.
import { createSignal } from 'solid-js';
import { parseHidden, type Toggle, toggled } from '../utils/settings';
import { parseAccent, parseBackground, parseFlavor } from '../utils/theme';

const listeners = new AbortController();
import.meta.hot?.dispose(() => listeners.abort());

function createPreference<T>(key: string, parse: (stored: string | null) => T) {
  // Wrapped in an object: given a bare function, createSignal would make a derived signal.
  const [state, setState] = createSignal({ value: parse(localStorage.getItem(key)) });

  window.addEventListener(
    'storage',
    (event) => {
      if (event.key === key) setState({ value: parse(event.newValue) });
    },
    { signal: listeners.signal },
  );

  const save = (next: T) => {
    localStorage.setItem(key, String(next));
    setState({ value: next });
  };
  return [() => state().value, save] as const;
}

export const [flavor, setFlavor] = createPreference('flavor', parseFlavor);
export const [accent, setAccent] = createPreference('accent', parseAccent);
export const [background, setBackground] = createPreference('background', parseBackground);
const [hidden, setHidden] = createPreference('hidden', parseHidden);

export const isVisible = (key: Toggle) => !hidden().includes(key);
export const toggle = (key: Toggle) => setHidden(toggled(hidden(), key));
