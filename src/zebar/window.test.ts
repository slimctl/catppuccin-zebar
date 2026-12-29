import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const setSize = vi.fn(async (_size: { width: number; height: number }) => {});
const setAlwaysOnTop = vi.fn(async (_onTop: boolean) => {});
vi.mock('zebar', () => ({ currentWidget: () => ({ tauriWindow: { setSize, setAlwaysOnTop } }) }));

// Loads the module into a window of a given height, as a page (re)load does.
async function load(innerHeight: number) {
  vi.stubGlobal('window', { innerHeight, innerWidth: 1000, devicePixelRatio: 2 });
  vi.stubGlobal('document', { documentElement: { style: { setProperty: vi.fn() } } });
  vi.resetModules();
  return import('./window');
}

const heights = () => setSize.mock.calls.map(([size]) => size.height);
const settle = () => new Promise((resolve) => setTimeout(resolve));

beforeEach(() => vi.clearAllMocks());
afterEach(() => vi.unstubAllGlobals());

describe('window', () => {
  it('grows below the bar and shrinks back', async () => {
    const { expandWindow, restoreWindow } = await load(40);

    expandWindow(100);
    restoreWindow();
    await settle();

    expect(heights()).toEqual([280, 80]);
  });

  it('shrinks back after a reload while a panel was open', async () => {
    await load(254);
    await settle();

    expect(heights()).toEqual([80]);
    expect(setAlwaysOnTop).toHaveBeenLastCalledWith(false);
  });
});
