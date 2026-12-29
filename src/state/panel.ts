// Only one panel can be open, because they all share the bar's window.
import { createSignal } from 'solid-js';
import { expandWindow, restoreWindow } from '../zebar/window';

// A plain variable for decisions, because signal writes are only visible after a batch.
let current: { id: string; pinned: boolean } | null = null;
// ownedWrite: a component can close its panel while it is being removed.
const [openId, setOpenId] = createSignal<string | null>(null, { ownedWrite: true });

export const isOpen = (id: string) => openId() === id;

/** A pinned panel is not replaced by pointing at another item. */
export function openPanel(id: string, height: number, pinned = false) {
  current = { id, pinned };
  setOpenId(id);
  expandWindow(height);
}

/**
 * As in the Mac menu bar: while a panel is open, pointing at another item opens that one.
 * Returns whether it did.
 */
export function switchPanel(id: string, height: number): boolean {
  if (!current || current.pinned || current.id === id) return false;
  openPanel(id, height);
  return true;
}

export function closePanel(id: string) {
  if (current?.id !== id) return;
  current = null;
  setOpenId(null);
  restoreWindow();
}
