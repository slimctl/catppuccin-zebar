import { createRoot, flush } from 'solid-js';
import { afterAll, describe, expect, it, vi } from 'vitest';
import { useSources } from '../zebar/providers';
import { applyPreferences } from './apply';
import { setAccent, setCity, setFlavor, setFont, setIconColors, toggle } from './preferences';

vi.mock('../zebar/providers', () => ({ useSources: vi.fn() }));

const html = vi.hoisted(() => {
  const element = {
    className: '',
    dataset: {} as Record<string, string>,
    style: { setProperty: vi.fn(), fontFamily: '' },
  };
  vi.stubGlobal('document', { documentElement: element });
  vi.stubGlobal('window', new EventTarget());
  vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => {} });
  return element;
});

afterAll(() => vi.unstubAllGlobals());

describe('applyPreferences', () => {
  it('applies the choices at the start and after every change', () => {
    const ghent = { name: 'Ghent', latitude: 51.05, longitude: 3.72 };
    const dispose = createRoot((disposeRoot) => {
      applyPreferences();
      return disposeRoot;
    });
    flush();

    expect(html.className).toBe('mocha');
    expect(useSources).toHaveBeenLastCalledWith(expect.arrayContaining(['cpu']), null);

    setFlavor('latte');
    setAccent('peach');
    setCity(ghent);
    setIconColors('accent');
    setFont('Cascadia Code');
    toggle('cpu');
    flush();

    expect(html.className).toBe('latte');
    expect(html.dataset.icons).toBe('accent');
    expect(html.style.fontFamily).toContain('"Cascadia Code"');
    expect(html.style.setProperty).toHaveBeenLastCalledWith(
      '--accent',
      expect.stringContaining('peach'),
    );
    expect(useSources).toHaveBeenLastCalledWith(expect.not.arrayContaining(['cpu']), ghent);
    dispose();
  });
});
