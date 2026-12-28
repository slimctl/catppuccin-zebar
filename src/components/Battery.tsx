import BatteryCharging from '@lucide/solid/icons/battery-charging';
import BatteryMedium from '@lucide/solid/icons/battery-medium';
import Plug from '@lucide/solid/icons/plug';
import { Show } from 'solid-js';
import { isVisible } from '../state/preferences';
import { formatDuration } from '../utils/format';
import { batteryLevel, iconClass, warningClass } from '../utils/warning';
import type { Output } from '../zebar/providers';
import { Detail, HoverPanel } from './HoverPanel';

type Status = NonNullable<Output['battery']>;

function batteryStatus(battery: Status) {
  const { isCharging, timeTillEmpty, timeTillFull } = battery;
  const time = isCharging
    ? timeTillFull && `${formatDuration(timeTillFull)} until full`
    : timeTillEmpty && `${formatDuration(timeTillEmpty)} left`;

  // On Windows, 'full' means on mains power and not charging, at any charge level.
  return battery.state === 'full' ? 'Plugged in' : time || battery.state;
}

export function Battery(props: { battery: NonNullable<Output['battery']> }) {
  // 'full' means on mains power without charging.
  const level = () => {
    const { chargePercent, isCharging, state } = props.battery;
    return batteryLevel(chargePercent, isCharging || state === 'full');
  };
  const color = () => iconClass(level(), 'text-ctp-flamingo accent-icons:text-accent');

  return (
    <HoverPanel
      title="Battery"
      label={
        <>
          <Show
            when={props.battery.isCharging}
            fallback={
              <Show
                when={props.battery.state === 'full'}
                fallback={<BatteryMedium size={14} class={color()} />}
              >
                <Plug size={14} class={color()} />
              </Show>
            }
          >
            <BatteryCharging size={14} class={color()} />
          </Show>
          <Show when={isVisible('battery.percent')}>
            <span class={['min-w-[3ch] tabular-nums', warningClass(level())]}>
              {Math.round(props.battery.chargePercent)}%
            </span>
          </Show>
        </>
      }
    >
      <Detail label="Status" value={batteryStatus(props.battery)} />
      <Detail label="Health" value={`${Math.round(props.battery.healthPercent)}%`} />
    </HoverPanel>
  );
}
