import { partsOf, type Toggle, type WidgetKey } from './settings';

/** Which widgets use each of Zebar's data sources. */
const USED_BY = {
  glazewm: ['workspaces', 'tiling'],
  date: ['date'],
  weather: ['weather'],
  media: ['media'],
  keyboard: ['keyboard'],
  audio: ['volume'],
  network: ['network'],
  // The public address in the network panel, and the city in the weather panel.
  ip: ['network', 'weather'],
  cpu: ['cpu'],
  memory: ['memory'],
  disk: ['disk'],
  battery: ['battery'],
} satisfies Record<string, WidgetKey[]>;

export type SourceName = keyof typeof USED_BY;

// These have nothing left to show when every part is off.
const ONLY_PARTS: WidgetKey[] = ['date', 'network'];

export function isShown(widget: WidgetKey, isVisible: (key: Toggle) => boolean): boolean {
  if (!isVisible(widget)) return false;
  return !ONLY_PARTS.includes(widget) || partsOf(widget).some((part) => isVisible(part.key));
}

export function neededSources(isVisible: (key: Toggle) => boolean): SourceName[] {
  return (Object.keys(USED_BY) as SourceName[]).filter((source) =>
    USED_BY[source].some((widget) => isShown(widget, isVisible)),
  );
}
