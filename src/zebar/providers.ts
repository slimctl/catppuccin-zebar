import { createStore, reconcile } from 'solid-js';
import * as zebar from 'zebar';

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
  weather: { type: 'weather' },
  ip: { type: 'ip' },
});

export type Output = typeof providers.outputMap;

const [store, setStore] = createStore({ ...providers.outputMap });
providers.onOutput((next) => setStore(reconcile(next, 'id')));

// Not tied to a component: hot reload remounts components, and stopped providers stay stopped.
import.meta.hot?.dispose(() => providers.stopAll());

/** Reactive view of all provider outputs. A value is null until its provider emits. */
export const output = store;
