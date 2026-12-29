type Widget = { label: string; parts?: Record<string, string> };

/**
 * What the settings menu can hide, with the labels it shows.
 * A widget with `parts` can also hide each of those on its own.
 */
export const WIDGETS = {
  // In the order they have on the bar.
  workspaces: { label: 'Workspaces', parts: { app: 'Focused app' } },
  tiling: { label: 'Tiling direction' },
  media: {
    label: 'Now playing',
    parts: { title: 'Title', time: 'Time', progress: 'Progress bar', skip: 'Skip buttons' },
  },
  date: { label: 'Date and time', parts: { day: 'Date', time: 'Time' } },
  weather: { label: 'Weather', parts: { temperature: 'Temperature' } },
  wsl: { label: 'WSL', parts: { status: 'Status text' } },
  cpu: { label: 'CPU', parts: { percent: 'Percentage' } },
  memory: { label: 'Memory', parts: { percent: 'Percentage' } },
  disk: { label: 'Disk', parts: { free: 'Free space' } },
  network: {
    label: 'Network',
    parts: { icon: 'Icon', name: 'Wi-Fi name', download: 'Download', upload: 'Upload' },
  },
  bluetooth: { label: 'Bluetooth' },
  keyboard: { label: 'Keyboard', parts: { layout: 'Layout name' } },
  volume: { label: 'Volume', parts: { percent: 'Percentage' } },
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

export function parseHidden(value: string | null): Toggle[] {
  const names = value?.split(',') ?? [];
  return TOGGLE_KEYS.filter((key) => names.includes(key));
}

export function toggled(hidden: Toggle[], key: Toggle): Toggle[] {
  return hidden.includes(key) ? hidden.filter((item) => item !== key) : [...hidden, key];
}
