import { createStore, reconcile } from 'solid-js';
import * as zebar from 'zebar';
import { activeVpn } from '../utils/network';

/** Zebar reports network traffic per refresh, so speeds depend on this. */
export const NETWORK_REFRESH_MS = 5000;

const providers = zebar.createProviderGroup({
  glazewm: { type: 'glazewm' },
  date: { type: 'date', formatting: 'EEE d MMM  HH:mm' },
  cpu: { type: 'cpu' },
  memory: { type: 'memory' },
  battery: { type: 'battery' },
  network: { type: 'network', refreshInterval: NETWORK_REFRESH_MS },
  media: { type: 'media' },
  audio: { type: 'audio' },
  ip: { type: 'ip' },
});

export type Output = typeof providers.outputMap & { weather: zebar.WeatherOutput | null };

let outputs = providers.outputMap;
// Weather has its own provider, because it is replaced when the city changes.
let weather: ReturnType<typeof createWeather> | undefined;
let weatherOutput: zebar.WeatherOutput | null = null;

const [store, setStore] = createStore<Output>({ ...outputs, weather: null });
const publish = () => setStore(reconcile({ ...outputs, weather: weatherOutput }, 'id'));

// Zebar looks up the public IP only once an hour, so ask again when a VPN turns on or off.
let vpn: string | null | undefined;
function refreshIpOnVpnChange(network: Output['network']) {
  if (!network) return;
  const current = activeVpn(network.interfaces)?.name ?? null;
  // Wait a moment, so that the new route is in place. Nothing to refresh at startup.
  if (vpn !== undefined && current !== vpn) setTimeout(() => providers.raw.ip.restart(), 5000);
  vpn = current;
}

providers.onOutput((next) => {
  refreshIpOnVpnChange(next.network);
  outputs = next;
  publish();
});

function createWeather(location: { latitude: number; longitude: number } | null) {
  // Without coordinates, Zebar estimates them from the public IP address.
  return zebar.createProvider({
    type: 'weather',
    latitude: location?.latitude,
    longitude: location?.longitude,
  });
}

export function setWeatherLocation(location: { latitude: number; longitude: number } | null) {
  weather?.stop();
  weatherOutput = null;
  publish();

  const provider = createWeather(location);
  weather = provider;
  provider.onOutput((next) => {
    // A replaced provider may still report once.
    if (provider !== weather) return;
    weatherOutput = next;
    publish();
  });
}

// Not tied to a component: hot reload remounts components, and stopped providers stay stopped.
import.meta.hot?.dispose(() => {
  providers.stopAll();
  weather?.stop();
});

/** Reactive view of all provider outputs. A value is null until its provider emits. */
export const output = store;
