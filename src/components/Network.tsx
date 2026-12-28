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
import { formatRate } from '../utils/format';
import { NETWORK_REFRESH_MS, type Output } from '../zebar/providers';
import { HoverDetails } from './HoverDetails';

export function Network(props: { network: NonNullable<Output['network']> }) {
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

  const details = () => {
    const connection = props.network.defaultInterface;
    if (!connection) return 'Not connected';

    const signal = props.network.defaultGateway?.signalStrength;
    return [
      props.network.defaultGateway?.ssid,
      connection.friendlyName ?? connection.name,
      connection.ipv4Addresses[0],
      signal == null ? null : `Signal ${signal}%`,
    ]
      .filter(Boolean)
      .join(' · ');
  };

  const rate = (bytes: number) => formatRate(bytes / (NETWORK_REFRESH_MS / 1000));

  return (
    <span class="group flex items-center gap-1 text-ctp-sky">
      <HoverDetails text={details()} />
      <Icon size={14} />
      <span class="hidden 2xl:inline">{props.network.defaultGateway?.ssid}</span>
      <Show when={isVisible('speed') && props.network.traffic}>
        {(traffic) => (
          <span class="flex items-center gap-2 tabular-nums">
            <span class="flex items-center gap-1 text-ctp-subtext1">
              <ArrowDown size={12} class="text-ctp-sapphire" />
              <span class="min-w-[7ch]">{rate(traffic().received.bytes)}</span>
            </span>
            <span class="flex items-center gap-1 text-ctp-subtext1">
              <ArrowUp size={12} class="text-ctp-lavender" />
              <span class="min-w-[7ch]">{rate(traffic().transmitted.bytes)}</span>
            </span>
          </span>
        )}
      </Show>
    </span>
  );
}
