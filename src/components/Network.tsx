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
import type { Output } from '../zebar/providers';
import { Detail, HoverPanel } from './HoverPanel';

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

  // The speeds turn red along with the icon when there is no connection.
  const textColor = () => (connection() ? 'text-ctp-subtext1' : warningClass('critical'));
  // Idle speeds are dimmed, but not while disconnected: the red warning has to stay bright.
  const dimmed = (bytes: number) => !!connection() && speed(bytes).idle;

  return (
    <HoverPanel
      title="Network"
      label={
        <>
          <Show when={isVisible('network.icon')}>
            <Icon
              size={14}
              class={iconClass(
                connection() ? null : 'critical',
                'text-ctp-blue accent-icons:text-accent',
              )}
            />
          </Show>
          <Show when={isVisible('network.name')}>
            <span class="hidden 2xl:inline">{props.network.defaultGateway?.ssid}</span>
          </Show>
          <Show when={props.network.traffic}>
            {(traffic) => (
              <span class="flex items-center gap-2 tabular-nums">
                <Show when={isVisible('network.download')}>
                  <span
                    class={[
                      'flex items-center gap-1',
                      textColor(),
                      { 'opacity-70 latte:opacity-100': dimmed(traffic().received.bytes) },
                    ]}
                  >
                    <ArrowDown size={12} class="text-ctp-blue accent-icons:text-accent" />
                    <span>{speed(traffic().received.bytes).text}</span>
                  </span>
                </Show>
                <Show when={isVisible('network.upload')}>
                  <span
                    class={[
                      'flex items-center gap-1',
                      textColor(),
                      { 'opacity-70 latte:opacity-100': dimmed(traffic().transmitted.bytes) },
                    ]}
                  >
                    <ArrowUp size={12} class="text-ctp-blue accent-icons:text-accent" />
                    <span>{speed(traffic().transmitted.bytes).text}</span>
                  </span>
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
