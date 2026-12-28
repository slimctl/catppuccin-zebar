/** What the settings menu can hide, with the label it shows. */
export const TOGGLES = {
  date: 'Date',
  media: 'Music',
  volume: 'Volume',
  weather: 'Weather',
  network: 'Network',
  speed: 'Speed',
  cpu: 'CPU',
  memory: 'RAM',
  battery: 'Battery',
} as const;
export type Toggle = keyof typeof TOGGLES;

export const TOGGLE_KEYS = Object.keys(TOGGLES) as Toggle[];

/** Hidden items are stored as a comma-separated list. Unknown names are dropped. */
export function parseHidden(value: string | null): Toggle[] {
  const names = value?.split(',') ?? [];
  return TOGGLE_KEYS.filter((key) => names.includes(key));
}

export function toggled(hidden: Toggle[], key: Toggle): Toggle[] {
  return hidden.includes(key) ? hidden.filter((item) => item !== key) : [...hidden, key];
}
