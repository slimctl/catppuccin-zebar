export const FLAVORS = ['latte', 'frappe', 'macchiato', 'mocha'] as const;
export type Flavor = (typeof FLAVORS)[number];

export const DEFAULT_FLAVOR: Flavor = 'mocha';

export function parseFlavor(value: string | null): Flavor {
  return FLAVORS.find((flavor) => flavor === value) ?? DEFAULT_FLAVOR;
}

export const ACCENTS = [
  'rosewater',
  'flamingo',
  'pink',
  'mauve',
  'red',
  'maroon',
  'peach',
  'yellow',
  'green',
  'teal',
  'sky',
  'sapphire',
  'blue',
  'lavender',
] as const;
export type Accent = (typeof ACCENTS)[number];

export const DEFAULT_ACCENT: Accent = 'mauve';

export function parseAccent(value: string | null): Accent {
  return ACCENTS.find((accent) => accent === value) ?? DEFAULT_ACCENT;
}

/** The CSS value of an accent. It follows the active flavor. */
export const accentColor = (accent: Accent) => `var(--catppuccin-color-${accent})`;

export const BACKGROUNDS = ['filled', 'transparent'] as const;
export type Background = (typeof BACKGROUNDS)[number];

export function parseBackground(value: string | null): Background {
  return BACKGROUNDS.find((background) => background === value) ?? 'filled';
}

export const ICON_COLORS = ['colorful', 'accent'] as const;
export type IconColors = (typeof ICON_COLORS)[number];

export function parseIconColors(value: string | null): IconColors {
  return ICON_COLORS.find((colors) => colors === value) ?? 'colorful';
}

/** How CPU, memory, disk and WSL are named on the bar. */
export const STAT_STYLES = ['icons', 'text'] as const;
export type StatStyle = (typeof STAT_STYLES)[number];

export function parseStatStyle(value: string | null): StatStyle {
  return STAT_STYLES.find((style) => style === value) ?? 'icons';
}
