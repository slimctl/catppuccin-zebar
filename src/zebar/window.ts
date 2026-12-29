import { PhysicalSize } from '@tauri-apps/api/dpi';
import { currentWidget } from 'zebar';
import pack from '../../zpack.json';

// In CSS pixels. Not read from the window, which is still tall if the page reloads with a panel open.
const BAR_HEIGHT = Number.parseInt(pack.widgets[0]?.presets[0]?.height ?? '40', 10);

// Resizing is asynchronous. One step at a time, so quick mouse moves cannot overtake each other.
let queue = Promise.resolve();
function enqueue(step: () => Promise<void>) {
  queue = queue.then(step).catch(console.error);
}

/** Grows the bar's window downwards to make room for a panel, and keeps it above other windows. */
export function expandWindow(panelHeight: number) {
  enqueue(async () => {
    // The bar layout keeps this height instead of stretching with the window.
    document.documentElement.style.setProperty('--bar-height', `${BAR_HEIGHT}px`);

    await currentWidget().tauriWindow.setAlwaysOnTop(true);
    await resize(BAR_HEIGHT + panelHeight);
  });
}

export function restoreWindow() {
  enqueue(async () => {
    await resize(BAR_HEIGHT);
    await currentWidget().tauriWindow.setAlwaysOnTop(false);
  });
}

function resize(height: number) {
  const scale = window.devicePixelRatio;
  const size = new PhysicalSize(Math.round(window.innerWidth * scale), Math.round(height * scale));
  return currentWidget().tauriWindow.setSize(size);
}

if (window.innerHeight > BAR_HEIGHT) restoreWindow();
