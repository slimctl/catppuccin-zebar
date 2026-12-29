import { beforeEach, describe, expect, it, vi } from 'vitest';

// What happened to the providers, in order.
const log: string[] = [];
let failStop = false;

vi.mock('zebar', () => ({
  createProvider: (config: { type: string; latitude?: number }) => {
    const name = config.latitude ? `${config.type} ${config.latitude}` : config.type;
    log.push(`start ${name}`);
    return {
      onOutput: () => {},
      onError: () => {},
      stop: async () => {
        await new Promise((resolve) => setTimeout(resolve));
        log.push(`stopped ${name}`);
        if (failStop) throw new Error('No provider found with config.');
      },
    };
  },
}));

const settle = () => new Promise((resolve) => setTimeout(resolve, 20));
const ghent = { name: 'Ghent', latitude: 51.05, longitude: 3.72 };

async function load() {
  vi.resetModules();
  return (await import('./providers')).useSources;
}

beforeEach(() => {
  log.length = 0;
  failStop = false;
});

describe('useSources', () => {
  it('starts only what is asked for, and leaves running ones alone', async () => {
    const useSources = await load();

    useSources(['cpu'], null);
    useSources(['cpu', 'memory'], null);
    await settle();

    expect(log).toEqual(['start cpu', 'start memory']);
  });

  it('stops what is no longer needed', async () => {
    const useSources = await load();

    useSources(['cpu', 'memory'], null);
    useSources(['memory'], null);
    await settle();

    expect(log).toEqual(['start cpu', 'start memory', 'stopped cpu']);
  });

  // Zebar tells providers apart by their config, so a stop that runs late also silences a new twin.
  it('finishes stopping before it starts the same one again', async () => {
    const useSources = await load();

    useSources(['cpu'], null);
    useSources([], null);
    useSources(['cpu'], null);
    await settle();

    expect(log).toEqual(['start cpu', 'stopped cpu', 'start cpu']);
  });

  it('replaces the weather when the city changes', async () => {
    const useSources = await load();

    useSources(['weather'], null);
    useSources(['weather'], ghent);
    useSources(['weather'], { ...ghent });
    await settle();

    expect(log).toEqual(['start weather', 'stopped weather', 'start weather 51.05']);
  });

  // Another monitor's bar may have stopped the shared provider already.
  it('carries on when stopping fails', async () => {
    const useSources = await load();
    failStop = true;
    vi.spyOn(console, 'warn').mockImplementation(() => {});

    useSources(['cpu'], null);
    useSources(['memory'], null);
    await settle();

    expect(log).toContain('start memory');
  });
});
