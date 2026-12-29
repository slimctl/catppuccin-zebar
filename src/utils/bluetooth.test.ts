import { describe, expect, it } from 'vitest';
import { parseDevices } from './bluetooth';

describe('parseDevices', () => {
  it('reads names and battery levels, also without a level', () => {
    expect(parseDevices('MX Master 3S|90\r\nSpeaker|\r\n')).toEqual([
      { name: 'MX Master 3S', battery: 90 },
      { name: 'Speaker', battery: null },
    ]);
    expect(parseDevices('')).toEqual([]);
  });
});
