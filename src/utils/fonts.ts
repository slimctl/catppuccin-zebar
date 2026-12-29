/** Font names from PowerShell, one per line, sorted and without repeats. */
export function parseFonts(output: string): string[] {
  const names = output.split('\n').map((line) => line.trim());
  return [...new Set(names.filter(Boolean))].sort((a, b) => a.localeCompare(b));
}

/** The first fonts with every typed word in their name, in any order. */
export function matchFonts(fonts: string[], query: string, limit = 6): string[] {
  const words = query.toLowerCase().split(' ').filter(Boolean);
  if (!words.length) return [];
  return fonts
    .filter((font) => words.every((word) => font.toLowerCase().includes(word)))
    .slice(0, limit);
}

/** The CSS font-family for a chosen font. Empty means the default font. */
export function fontStack(font: string): string {
  return font ? `${JSON.stringify(font)}, ui-sans-serif, system-ui, sans-serif` : '';
}
