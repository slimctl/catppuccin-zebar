export function parseFonts(output: string): string[] {
  const names = output.split('\n').map((line) => line.trim());
  return [...new Set(names.filter(Boolean))].sort((a, b) => a.localeCompare(b));
}

export function matchFonts(fonts: string[], query: string, limit = 6): string[] {
  const words = query.toLowerCase().split(' ').filter(Boolean);
  if (!words.length) return [];
  return fonts
    .filter((font) => words.every((word) => font.toLowerCase().includes(word)))
    .slice(0, limit);
}

// Used if installed, under either of the names Nerd Fonts has given it. Nothing is bundled.
const DEFAULT_FONTS = ['JetBrainsMono NF', 'JetBrainsMono Nerd Font'];

/** The CSS font list for a chosen font, or for the default when the name is empty. */
export function fontStack(font: string): string {
  const names = (font ? [font] : DEFAULT_FONTS).map((name) => JSON.stringify(name));
  return [...names, 'ui-sans-serif', 'system-ui', 'sans-serif'].join(', ');
}
