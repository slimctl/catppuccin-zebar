type Widget = { label: string; parts?: Record<string, string> };

/**
 * What the settings menu can hide, with the labels it shows.
 * A widget with `parts` can also hide each of those on its own.
 */
export const WIDGETS = {
  workspaces: { label: 'Workspaces' },
  media: {
    label: 'Music',
    parts: { title: 'Title', time: 'Time', progress: 'Progress bar', skip: 'Skip buttons' },
  },
  date: { label: 'Clock', parts: { day: 'Date', time: 'Time' } },
  tiling: { label: 'Tiling direction' },
  weather: { label: 'Weather', parts: { temperature: 'Temperature' } },
  wsl: { label: 'WSL', parts: { status: 'Status text' } },
  keyboard: { label: 'Keyboard', parts: { layout: 'Layout name' } },
  volume: { label: 'Volume', parts: { percent: 'Percentage' } },
  network: {
    label: 'Network',
    parts: { icon: 'Icon', name: 'Wi-Fi name', download: 'Download', upload: 'Upload' },
  },
  cpu: { label: 'CPU', parts: { percent: 'Percentage' } },
  memory: { label: 'RAM', parts: { percent: 'Percentage' } },
  disk: { label: 'Disk', parts: { free: 'Free space' } },
  battery: { label: 'Battery', parts: { percent: 'Percentage' } },
} as const satisfies Record<string, Widget>;

export type WidgetKey = keyof typeof WIDGETS;
// 'media.title' | 'media.time' | ... for every widget that has parts.
type PartKey = {
  [K in WidgetKey]: (typeof WIDGETS)[K] extends { parts: infer P }
    ? `${K}.${keyof P & string}`
    : never;
}[WidgetKey];
export type Toggle = WidgetKey | PartKey;

export const WIDGET_KEYS = Object.keys(WIDGETS) as WidgetKey[];

/** The hideable parts of a widget with their labels. Empty when it has none. */
export function partsOf(widget: WidgetKey) {
  const { parts = {} }: Widget = WIDGETS[widget];
  return Object.entries(parts).map(([part, label]) => ({
    key: `${widget}.${part}` as Toggle,
    label,
  }));
}

const TOGGLE_KEYS = WIDGET_KEYS.flatMap((widget): Toggle[] => [
  widget,
  ...partsOf(widget).map((part) => part.key),
]);

/** Hidden items are stored as a comma-separated list. Unknown names are dropped. */
export function parseHidden(value: string | null): Toggle[] {
  const names = value?.split(',') ?? [];
  return TOGGLE_KEYS.filter((key) => names.includes(key));
}

export function toggled(hidden: Toggle[], key: Toggle): Toggle[] {
  return hidden.includes(key) ? hidden.filter((item) => item !== key) : [...hidden, key];
}
