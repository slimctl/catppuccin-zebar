import { describe, expect, it } from 'vitest';
import { activeVpn } from './network';

const adapter = (changes: object) => ({
  name: 'adapter',
  friendlyName: 'Wi-Fi',
  description: 'Intel(R) Wi-Fi 6E',
  type: 'wifi',
  ipv4Addresses: ['192.168.1.20'],
  ...changes,
});

describe('activeVpn', () => {
  it('finds none among ordinary adapters', () => {
    const hyperV = adapter({ friendlyName: 'vEthernet', type: 'ethernet' });

    expect(activeVpn([adapter({}), hyperV])).toBeNull();
  });

  it('recognises a VPN by its adapter type', () => {
    const office = adapter({ friendlyName: 'Office', type: 'ppp' });

    expect(activeVpn([adapter({}), office])).toEqual({ name: 'Office', address: '192.168.1.20' });
  });

  it('recognises a VPN by its name', () => {
    const tap = adapter({
      friendlyName: 'Ethernet 2',
      description: 'TAP-Windows Adapter V9',
      type: 'ethernet',
    });

    expect(activeVpn([tap])?.name).toBe('Ethernet 2');
  });

  it('ignores a VPN adapter that is not connected', () => {
    const tailscale = { friendlyName: 'Tailscale', type: 'proprietary_virtual' };

    expect(activeVpn([adapter({ ...tailscale, ipv4Addresses: [] })])).toBeNull();
    expect(activeVpn([adapter({ ...tailscale, ipv4Addresses: ['169.254.3.4'] })])).toBeNull();
  });
});
