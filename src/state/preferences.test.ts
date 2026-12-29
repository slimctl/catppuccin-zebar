import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const storage = new Map<string, string>();
let browser: EventTarget;

// Solid applies writes in batches. resetModules also reloads Solid, so flush comes from each load.
let flush: () => void;

// The module reads localStorage when it loads, so each test imports a fresh copy.
async function load() {
  ({ flush } = await import('solid-js'));
  return import('./preferences');
}

// What another monitor's bar causes by saving a value.
function changeElsewhere(key: string, newValue: string) {
  browser.dispatchEvent(Object.assign(new Event('storage'), { key, newValue }));
  flush();
}

beforeEach(() => {
  storage.clear();
  browser = new EventTarget();
  vi.stubGlobal('window', browser);
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  vi.resetModules();
});

afterEach(() => vi.unstubAllGlobals());

describe('preferences', () => {
  it('starts with the defaults', async () => {
    const preferences = await load();

    expect(preferences.flavor()).toBe('mocha');
    expect(preferences.accent()).toBe('mauve');
    expect(preferences.isVisible('cpu')).toBe(true);
  });

  it('loads saved choices', async () => {
    storage.set('flavor', 'latte').set('hidden', 'cpu,date');
    const preferences = await load();

    expect(preferences.flavor()).toBe('latte');
    expect(preferences.isVisible('cpu')).toBe(false);
    expect(preferences.isVisible('volume')).toBe(true);
  });

  it('updates and saves a new choice', async () => {
    const preferences = await load();

    preferences.setAccent('peach');
    preferences.toggle('cpu');
    flush();

    expect(preferences.accent()).toBe('peach');
    expect(preferences.isVisible('cpu')).toBe(false);
    expect(storage.get('accent')).toBe('peach');
    expect(storage.get('hidden')).toBe('cpu');
  });

  it('saves and loads the weather city', async () => {
    const ghent = { name: 'Ghent', latitude: 51.05, longitude: 3.72 };
    (await load()).setCity(ghent);
    vi.resetModules();

    expect((await load()).city()).toEqual(ghent);
  });

  it('keeps the network icon on a narrow screen, where it is all the network shows', async () => {
    storage.set('hidden', 'network.icon,network.name,network.download,network.upload');
    Object.assign(browser, {
      matchMedia: () => ({ matches: true, addEventListener: () => {} }),
    });
    const preferences = await load();
    const { isShown } = await import('../utils/sources');

    expect(preferences.isVisible('network.icon')).toBe(true);
    expect(isShown('network', preferences.isVisible)).toBe(true);
  });

  it('follows changes made by another monitor', async () => {
    const preferences = await load();

    changeElsewhere('flavor', 'frappe');
    changeElsewhere('hidden', 'weather');

    expect(preferences.flavor()).toBe('frappe');
    expect(preferences.isVisible('weather')).toBe(false);
  });
});
