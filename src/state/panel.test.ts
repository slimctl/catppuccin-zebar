import { flush } from 'solid-js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { expandWindow, restoreWindow } from '../zebar/window';
import { closePanel, closePanelSoon, isOpen, openPanel } from './panel';

vi.mock('../zebar/window', () => ({ expandWindow: vi.fn(), restoreWindow: vi.fn() }));

beforeEach(() => {
  vi.useFakeTimers();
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

  it('closes shortly after the mouse leaves, unless it comes back', () => {
    openPanel('cpu', 100);
    closePanelSoon('cpu');
    openPanel('cpu', 100);
    vi.advanceTimersByTime(1000);
    expect(restoreWindow).not.toHaveBeenCalled();

    closePanelSoon('cpu');
    vi.advanceTimersByTime(1000);
    flush();
    expect(isOpen('cpu')).toBe(false);
    expect(restoreWindow).toHaveBeenCalledOnce();
  });

  it('switches panels without shrinking the window in between', () => {
    openPanel('cpu', 100);
    closePanelSoon('cpu');
    openPanel('weather', 120);
    vi.advanceTimersByTime(1000);
    flush();

    expect(isOpen('weather')).toBe(true);
    expect(restoreWindow).not.toHaveBeenCalled();
  });

  it('keeps a pinned panel while the mouse moves over other items', () => {
    openPanel('settings', 200, true);
    openPanel('cpu', 100);
    closePanelSoon('settings');
    vi.advanceTimersByTime(1000);
    flush();

    expect(isOpen('settings')).toBe(true);
    expect(isOpen('cpu')).toBe(false);
  });
});
