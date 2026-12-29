// Saved choices. localStorage is shared by all monitors' bars, and its event keeps them in sync.
import { createSignal } from 'solid-js';
import { DEFAULT_DATE_FORMAT, DEFAULT_TIME_FORMAT } from '../utils/clock';
import { parseCity } from '../utils/location';
import { parseHidden, type Toggle, toggled } from '../utils/settings';
import {
  parseAccent,
  parseBackground,
  parseFlavor,
  parseIconColors,
  parseStatStyle,
} from '../utils/theme';
import { isNarrow } from './screen';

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
export const [statStyle, setStatStyle] = createPreference('stats', parseStatStyle);
export const [background, setBackground] = createPreference('background', parseBackground);
/** An installed font's name. Empty means the default, see `fontStack`. */
export const [font, setFont] = createPreference('font', (stored) => stored ?? '');
/** The weather city. Null means Zebar guesses it from the public IP address. */
export const [city, setCity] = createPreference('city', parseCity, JSON.stringify);
// An empty string is kept, so that the box in the settings can be cleared before typing.
export const [dateFormat, setDateFormat] = createPreference(
  'datePattern',
  (stored) => stored ?? DEFAULT_DATE_FORMAT,
);
export const [timeFormat, setTimeFormat] = createPreference(
  'timePattern',
  (stored) => stored ?? DEFAULT_TIME_FORMAT,
);
/** Download above upload, which is narrow enough to show on any screen. */
export const [stackedSpeeds, setStackedSpeeds] = createPreference(
  'stackedSpeeds',
  (stored) => stored === 'true',
);
const [hidden, setHidden] = createPreference('hidden', parseHidden);

// A narrow screen has no Wi-Fi name or speeds, so the icon cannot be switched off there: the
// network panel could not be opened.
export const isLocked = (key: Toggle) => key === 'network.icon' && isNarrow();
export const isVisible = (key: Toggle) => isLocked(key) || !hidden().includes(key);
export const toggle = (key: Toggle) => setHidden(toggled(hidden(), key));
