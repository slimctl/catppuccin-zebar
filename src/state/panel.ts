// Only one panel can be open, because they all share the bar's window.
import { createSignal } from 'solid-js';
import { expandWindow, restoreWindow } from '../zebar/window';

// Time to move the mouse from the bar into a panel.
const CLOSE_DELAY_MS = 200;

// A plain variable for decisions, because signal writes are only visible after a batch.
let current: { id: string; pinned: boolean } | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
// ownedWrite: a component can close its panel while it is being removed.
const [openId, setOpenId] = createSignal<string | null>(null, { ownedWrite: true });

export const isOpen = (id: string) => openId() === id;

/** A pinned panel stays until it is closed, and hovering elsewhere does not replace it. */
export function openPanel(id: string, height: number, pinned = false) {
  if (current?.pinned && !pinned) return;
  clearTimeout(timer);
  current = { id, pinned };
  setOpenId(id);
  expandWindow(height);
}

export function closePanel(id: string) {
  if (current?.id !== id) return;
  clearTimeout(timer);
  current = null;
  setOpenId(null);
  restoreWindow();
}

/** For when the mouse leaves. Coming back within the delay keeps the panel open. */
export function closePanelSoon(id: string) {
  if (current?.id !== id || current.pinned) return;
  clearTimeout(timer);
  timer = setTimeout(() => closePanel(id), CLOSE_DELAY_MS);
}
