// Saved choices. localStorage is shared by all monitors' bars, and its event keeps them in sync.
import { createSignal } from 'solid-js';
import { parseCity } from '../utils/location';
import { parseHidden, type Toggle, toggled } from '../utils/settings';
import { parseAccent, parseBackground, parseFlavor, parseIconColors } from '../utils/theme';

const listeners = new AbortController();
import.meta.hot?.dispose(() => listeners.abort());

function createPreference<T>(
  key: string,
  parse: (stored: string | null) => T,
  serialize: (value: T) => string = String,
) {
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
    localStorage.setItem(key, serialize(next));
    setState({ value: next });
  };
  return [() => state().value, save] as const;
}

export const [flavor, setFlavor] = createPreference('flavor', parseFlavor);
export const [accent, setAccent] = createPreference('accent', parseAccent);
export const [iconColors, setIconColors] = createPreference('icons', parseIconColors);
export const [background, setBackground] = createPreference('background', parseBackground);
/** An installed font's name. Empty means the default font. */
export const [font, setFont] = createPreference('font', (stored) => stored ?? '');
/** The weather city. Null means Zebar guesses it from the public IP address. */
export const [city, setCity] = createPreference('city', parseCity, JSON.stringify);
const [hidden, setHidden] = createPreference('hidden', parseHidden);

export const isVisible = (key: Toggle) => !hidden().includes(key);
export const toggle = (key: Toggle) => setHidden(toggled(hidden(), key));
