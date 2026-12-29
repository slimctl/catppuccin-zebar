import BluetoothIcon from '@lucide/solid/icons/bluetooth';
import { createSignal, For, Show } from 'solid-js';
import type { BluetoothDevice } from '../utils/bluetooth';
import { listDevices } from '../zebar/bluetooth';
import { openBluetoothSettings } from '../zebar/links';
import { Detail, HoverPanel } from './HoverPanel';

export function Bluetooth() {
  const [devices, setDevices] = createSignal<BluetoothDevice[]>([]);
  const [status, setStatus] = createSignal('Loading…');

  // Only asked when the panel opens, so nothing runs in the background.
  const load = async () => {
    try {
      const found = await listDevices();
      setDevices(found);
      setStatus(found.length ? '' : 'No device connected');
    } catch (error) {
      console.warn(error);
      setStatus('Cannot read Bluetooth');
    }
  };

  return (
    <HoverPanel
      title="Bluetooth"
      onOpen={load}
      label={
        <button
          type="button"
          class="hit-area group flex cursor-pointer"
          onClick={() =>
            openBluetoothSettings().catch((error) => console.error('Cannot open settings:', error))
          }
        >
          <span class="hover-circle">
            <BluetoothIcon size={14} class="text-ctp-blue accent-icons:text-accent" />
          </span>
        </button>
      }
    >
      <For each={devices()}>
        {(device) => (
          <Detail
            label={device.name}
            value={device.battery === null ? 'Connected' : `${device.battery}%`}
          />
        )}
      </For>
      <Show when={status()}>
        <span class="text-ctp-subtext0">{status()}</span>
      </Show>
    </HoverPanel>
  );
}
