import { PhysicalSize } from '@tauri-apps/api/dpi';
import { currentWidget } from 'zebar';

// The bar's own height in CSS pixels, remembered while the window is taller.
let barHeight: number | undefined;

// Resizing is asynchronous. One step at a time, so quick mouse moves cannot overtake each other.
let queue = Promise.resolve();
function enqueue(step: () => Promise<void>) {
  queue = queue.then(step).catch(console.error);
}

/** Grows the bar's window downwards to make room for a panel, and keeps it above other windows. */
export function expandWindow(panelHeight: number) {
  enqueue(async () => {
    barHeight ??= window.innerHeight;
    // The bar layout keeps this height instead of stretching with the window.
    document.documentElement.style.setProperty('--bar-height', `${barHeight}px`);

    await currentWidget().tauriWindow.setAlwaysOnTop(true);
    await resize(barHeight + panelHeight);
  });
}

export function restoreWindow() {
  enqueue(async () => {
    if (barHeight === undefined) return;

    await resize(barHeight);
    await currentWidget().tauriWindow.setAlwaysOnTop(false);
  });
}

function resize(height: number) {
  const scale = window.devicePixelRatio;
  const size = new PhysicalSize(Math.round(window.innerWidth * scale), Math.round(height * scale));
  return currentWidget().tauriWindow.setSize(size);
}
