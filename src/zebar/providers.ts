// Runs only the data sources that something on the bar shows.
import { createStore, reconcile } from 'solid-js';
import * as zebar from 'zebar';
import type { City } from '../utils/location';
import { activeVpn } from '../utils/network';
import type { SourceName } from '../utils/sources';

export type Output = {
  glazewm: zebar.GlazeWmOutput | null;
  date: zebar.DateOutput | null;
  weather: zebar.WeatherOutput | null;
  media: zebar.MediaOutput | null;
  keyboard: zebar.KeyboardOutput | null;
  audio: zebar.AudioOutput | null;
  network: zebar.NetworkOutput | null;
  ip: zebar.IpOutput | null;
  cpu: zebar.CpuOutput | null;
  memory: zebar.MemoryOutput | null;
  disk: zebar.DiskOutput | null;
  battery: zebar.BatteryOutput | null;
};

function configFor(name: SourceName, city: City | null): zebar.ProviderConfig {
  if (name === 'date') return { type: 'date', formatting: 'EEE d MMM  HH:mm' };
  if (name === 'network') return { type: 'network', refreshInterval: 5000 };
  // Without coordinates, Zebar estimates them from the public IP address.
  if (name === 'weather') {
    return { type: 'weather', latitude: city?.latitude, longitude: city?.longitude };
  }
  return { type: name };
}

const outputs = {} as Record<SourceName, unknown>;
const [store, setStore] = createStore({} as Output);
const publish = () => setStore(reconcile({ ...outputs } as Output, 'id'));

const running = new Map<
  SourceName,
  { key: string; provider: ReturnType<typeof zebar.createProvider> }
>();

// Zebar looks up the public IP only once an hour, so ask again when a VPN turns on or off.
let vpn: string | null | undefined;
function refreshIpOnVpnChange(network: Output['network']) {
  if (!network) return;
  const current = activeVpn(network.interfaces)?.name ?? null;
  // Wait a moment, so that the new route is in place. Nothing to refresh at startup.
  if (vpn !== undefined && current !== vpn) {
    setTimeout(() => running.get('ip')?.provider.restart(), 5000);
  }
  vpn = current;
}

function start(name: SourceName, config: zebar.ProviderConfig) {
  const provider = zebar.createProvider(config);
  running.set(name, { key: JSON.stringify(config), provider });

  const show = (next: unknown) => {
    // A replaced provider may still report once.
    if (running.get(name)?.provider !== provider) return;
    outputs[name] = next;
    publish();
  };
  provider.onOutput((next) => {
    if (name === 'network') refreshIpOnVpnChange(next as Output['network']);
    show(next);
  });
  provider.onError(() => show(null));
}

async function stop(name: SourceName) {
  const current = running.get(name);
  running.delete(name);
  outputs[name] = null;
  publish();
  try {
    await current?.provider.stop();
  } catch (error) {
    // All monitors share a provider, so another bar may have stopped it already.
    console.warn(`Cannot stop ${name}:`, error);
  }
}

async function sync(wanted: Map<SourceName, zebar.ProviderConfig>) {
  for (const [name, { key }] of running) {
    if (key !== JSON.stringify(wanted.get(name))) await stop(name);
  }
  for (const [name, config] of wanted) {
    if (!running.has(name)) start(name, config);
  }
}

// One change at a time: Zebar tells providers apart by their config, so a stop that is still under
// way would also silence a new provider with the same one.
let queue = Promise.resolve();

export function useSources(names: SourceName[], city: City | null) {
  const wanted = new Map(names.map((name) => [name, configFor(name, city)]));
  queue = queue.then(() => sync(wanted)).catch(console.error);
}

// Providers are not tied to a component, because hot reload remounts those. After a change to this
// file, reload the page: stopping providers and starting identical ones would silence the new ones.
import.meta.hot?.accept(() => window.location.reload());

/** Reactive view of all provider outputs. A value is null or missing until its provider emits. */
export const output = store;
