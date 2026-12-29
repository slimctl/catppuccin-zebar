// Smallest distance to the edges of the screen.
const MARGIN = 12;

/** How far from the right edge a panel goes to be centered under an item, and stay on screen. */
export function panelRight(
  itemLeft: number,
  itemRight: number,
  panelWidth: number,
  screenWidth: number,
): number {
  const centered = screenWidth - (itemLeft + itemRight + panelWidth) / 2;
  return Math.max(Math.min(centered, screenWidth - panelWidth - MARGIN), MARGIN);
}
