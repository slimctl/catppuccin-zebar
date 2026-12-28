import { formatRate } from './format';

type Adapter = {
  name: string;
  friendlyName: string | null;
  description: string | null;
  type: string;
  ipv4Addresses: string[];
};

// Adapter types that VPNs use, and names for those that pose as ordinary network cards.
const VPN_TYPES = ['ppp', 'tunnel', 'proprietary_virtual'];
const VPN_NAMES =
  /vpn|wireguard|wintun|tap-windows|tailscale|zerotier|anyconnect|forti|globalprotect|pangp|nordlynx/i;

// A disconnected adapter has no address, or only a self-assigned 169.254 one.
const realAddress = (adapter: Adapter) =>
  adapter.ipv4Addresses.find((address) => !address.startsWith('169.254.'));

/** The connected VPN, or null. This is a best guess from the adapter list. */
export function activeVpn(adapters: Adapter[]) {
  for (const adapter of adapters) {
    const looksLikeVpn =
      VPN_TYPES.includes(adapter.type) ||
      VPN_NAMES.test(`${adapter.name} ${adapter.friendlyName} ${adapter.description}`);
    const address = looksLikeVpn && realAddress(adapter);
    if (address) return { name: adapter.friendlyName ?? adapter.name, address };
  }
  return null;
}

// Slower than this is background chatter.
const IDLE_BYTES_PER_SECOND = 10 * 1024;

/** Zebar's figure is already per second, though it arrives once per refresh. */
export function speed(perSecond: number) {
  return { text: formatRate(perSecond), idle: perSecond < IDLE_BYTES_PER_SECOND };
}
