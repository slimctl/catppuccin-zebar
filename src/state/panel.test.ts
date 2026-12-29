import { flush } from 'solid-js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { expandWindow, restoreWindow } from '../zebar/window';
import { closePanel, isOpen, openPanel, switchPanel } from './panel';

vi.mock('../zebar/window', () => ({ expandWindow: vi.fn(), restoreWindow: vi.fn() }));

beforeEach(() => {
  for (const id of ['cpu', 'weather', 'settings']) closePanel(id);
  vi.clearAllMocks();
  flush();
});

describe('panels', () => {
  it('opens a panel and grows the window', () => {
    openPanel('cpu', 100);
    flush();

    expect(isOpen('cpu')).toBe(true);
    expect(expandWindow).toHaveBeenCalledWith(100);
  });

  it('closes a panel and restores the window', () => {
    openPanel('cpu', 100);
    closePanel('cpu');
    flush();

    expect(isOpen('cpu')).toBe(false);
    expect(restoreWindow).toHaveBeenCalledOnce();
  });

  it('only closes the panel that is named', () => {
    openPanel('cpu', 100);
    closePanel('weather');
    flush();

    expect(isOpen('cpu')).toBe(true);
    expect(restoreWindow).not.toHaveBeenCalled();
  });

  it('does not open a panel by pointing at it', () => {
    expect(switchPanel('cpu', 100)).toBe(false);
    flush();

    expect(isOpen('cpu')).toBe(false);
  });

  it('switches to the item pointed at while a panel is open', () => {
    openPanel('cpu', 100);
    expect(switchPanel('weather', 120)).toBe(true);
    flush();

    expect(isOpen('weather')).toBe(true);
    expect(restoreWindow).not.toHaveBeenCalled();
    // Pointing at it again is not a new switch.
    expect(switchPanel('weather', 120)).toBe(false);
  });

  it('keeps a pinned panel while the mouse moves over other items', () => {
    openPanel('settings', 200, true);
    expect(switchPanel('cpu', 100)).toBe(false);
    flush();

    expect(isOpen('settings')).toBe(true);
  });

  it('replaces a pinned panel when another item is clicked', () => {
    openPanel('settings', 200, true);
    openPanel('cpu', 100);
    flush();

    expect(isOpen('cpu')).toBe(true);
  });
});
