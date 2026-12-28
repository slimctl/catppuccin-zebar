import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as zebar from 'zebar';
import { setWeatherLocation } from './providers';

vi.mock('zebar', () => ({
  createProviderGroup: () => ({ outputMap: {}, onOutput: () => {}, stopAll: () => {} }),
  createProvider: vi.fn(() => ({ onOutput: () => {}, stop: () => {} })),
}));

const ghent = { latitude: 51.05, longitude: 3.72 };
const bruges = { latitude: 51.21, longitude: 3.22 };

beforeEach(() => vi.mocked(zebar.createProvider).mockClear());

describe('setWeatherLocation', () => {
  // Zebar tells providers apart by their config, so stopping one also silences a twin.
  it('keeps the running provider when the location is the same', () => {
    setWeatherLocation(null);
    setWeatherLocation(null);
    setWeatherLocation(ghent);
    setWeatherLocation({ ...ghent });

    expect(zebar.createProvider).toHaveBeenCalledTimes(2);
  });

  it('replaces the provider for another location', () => {
    setWeatherLocation(bruges);
    setWeatherLocation(null);

    expect(zebar.createProvider).toHaveBeenCalledTimes(2);
  });
});
