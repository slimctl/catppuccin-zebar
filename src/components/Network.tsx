import type { LucideIcon } from '@lucide/solid';
import ArrowDown from '@lucide/solid/icons/arrow-down';
import ArrowUp from '@lucide/solid/icons/arrow-up';
import Cable from '@lucide/solid/icons/network';
import Wifi from '@lucide/solid/icons/wifi';
import WifiHigh from '@lucide/solid/icons/wifi-high';
import WifiLow from '@lucide/solid/icons/wifi-low';
import WifiOff from '@lucide/solid/icons/wifi-off';
import WifiZero from '@lucide/solid/icons/wifi-zero';
import { dynamic } from '@solidjs/web';
import { Show } from 'solid-js';
import { isVisible } from '../state/preferences';
import { activeVpn, speed } from '../utils/network';
import { iconClass, warningClass } from '../utils/warning';
import { openNetworkSettings } from '../zebar/links';
import type { Output } from '../zebar/providers';
import { Detail, HoverPanel } from './HoverPanel';

function Speed(props: { icon: LucideIcon; bytes: number; connected: boolean }) {
  const Icon = dynamic(() => props.icon);
  const value = () => speed(props.bytes);

  return (
    <span
      class={[
        'flex items-center gap-1',
        props.connected ? 'text-ctp-subtext1' : warningClass('critical'),
        // Idle speeds are dimmed, but not while disconnected: the warning has to stay bright.
        { 'opacity-70 latte:opacity-100': props.connected && value().idle },
      ]}
    >
      <Icon size={12} class="text-ctp-blue accent-icons:text-accent" />
      <span>{value().text}</span>
    </span>
  );
}

export function Network(props: {
  network: NonNullable<Output['network']>;
  publicIp: string | undefined;
}) {
  const Icon = dynamic(() => {
    const connection = props.network.defaultInterface;
    if (!connection) return WifiOff;
    if (connection.type !== 'wifi') return Cable;

    const signal = props.network.defaultGateway?.signalStrength ?? 100;
    if (signal >= 75) return Wifi;
    if (signal >= 50) return WifiHigh;
    if (signal >= 25) return WifiLow;
    return WifiZero;
  });

  const connection = () => props.network.defaultInterface;
  const signal = () => props.network.defaultGateway?.signalStrength;

  return (
    <HoverPanel
      title="Network"
      label={
        <>
          <Show when={isVisible('network.icon')}>
            <button
              type="button"
              class="hit-area group flex cursor-pointer"
              onClick={() =>
                openNetworkSettings(connection()?.type === 'ethernet').catch((error) =>
                  console.error('Cannot open settings:', error),
                )
              }
            >
              <span class="hover-circle">
                <Icon
                  size={14}
                  class={iconClass(
                    connection() ? null : 'critical',
                    'text-ctp-blue accent-icons:text-accent',
                  )}
                />
              </span>
            </button>
          </Show>
          <Show when={isVisible('network.name')}>
            <span class="hidden 2xl:inline">{props.network.defaultGateway?.ssid}</span>
          </Show>
          <Show when={props.network.traffic}>
            {(traffic) => (
              <span class="hidden items-center gap-2 tabular-nums 2xl:flex">
                <Show when={isVisible('network.download')}>
                  <Speed
                    icon={ArrowDown}
                    bytes={traffic().received.bytes}
                    connected={!!connection()}
                  />
                </Show>
                <Show when={isVisible('network.upload')}>
                  <Speed
                    icon={ArrowUp}
                    bytes={traffic().transmitted.bytes}
                    connected={!!connection()}
                  />
                </Show>
              </span>
            )}
          </Show>
        </>
      }
    >
      <Show when={connection()} fallback={<span>Not connected</span>}>
        {(active) => (
          <>
            <Show when={props.network.defaultGateway?.ssid}>
              {(ssid) => <Detail label="Wi-Fi" value={ssid()} />}
            </Show>
            <Detail label="Adapter" value={active().friendlyName ?? active().name} />
            {/* The bar itself leaves the speeds out on narrow screens. */}
            <Show when={props.network.traffic}>
              {(traffic) => (
                <>
                  <Detail label="Download" value={speed(traffic().received.bytes).text} />
                  <Detail label="Upload" value={speed(traffic().transmitted.bytes).text} />
                </>
              )}
            </Show>
            <Show
              when={activeVpn(props.network.interfaces)}
              fallback={<Detail label="VPN" value="Off" />}
            >
              {(vpn) => (
                <>
                  <Detail label="VPN" value={vpn().name} />
                  <Detail label="VPN IP" value={vpn().address} />
                </>
              )}
            </Show>
            <Detail label="Local IP" value={active().ipv4Addresses[0] ?? 'None'} />
            <Show when={props.publicIp}>
              {(address) => <Detail label="Public IP" value={address()} />}
            </Show>
            <Show when={signal() != null}>
              <Detail label="Signal" value={`${signal()}%`} />
            </Show>
          </>
        )}
      </Show>
    </HoverPanel>
  );
}
