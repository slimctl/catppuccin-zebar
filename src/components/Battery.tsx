import BatteryCharging from '@lucide/solid/icons/battery-charging';
import BatteryMedium from '@lucide/solid/icons/battery-medium';
import Plug from '@lucide/solid/icons/plug';
import { isVisible } from '../state/preferences';
import { formatDuration } from '../utils/format';
import { batteryLevel } from '../utils/warning';
import type { Output } from '../zebar/providers';
import { Detail, Panel } from './Panel';
import { Stat, StatIcon } from './ui/Stat';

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
  const icon = () => {
    if (props.battery.isCharging) return BatteryCharging;
    return props.battery.state === 'full' ? Plug : BatteryMedium;
  };

  return (
    <Panel
      title="Battery"
      icon={<StatIcon icon={icon()} color="text-ctp-flamingo" level={level()} />}
      label={
        <Stat
          icon={icon()}
          color="text-ctp-flamingo"
          level={level()}
          value={isVisible('battery.percent') && `${Math.round(props.battery.chargePercent)}%`}
        />
      }
    >
      <Detail label="Status" value={batteryStatus(props.battery)} />
      <Detail label="Health" value={`${Math.round(props.battery.healthPercent)}%`} />
    </Panel>
  );
}
