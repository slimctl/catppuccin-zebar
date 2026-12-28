import Cloud from '@lucide/solid/icons/cloud';
import CloudDrizzle from '@lucide/solid/icons/cloud-drizzle';
import CloudLightning from '@lucide/solid/icons/cloud-lightning';
import CloudMoon from '@lucide/solid/icons/cloud-moon';
import CloudRain from '@lucide/solid/icons/cloud-rain';
import CloudSnow from '@lucide/solid/icons/cloud-snow';
import CloudSun from '@lucide/solid/icons/cloud-sun';
import Moon from '@lucide/solid/icons/moon';
import Sun from '@lucide/solid/icons/sun';
import { dynamic } from '@solidjs/web';
import type { Output } from '../zebar/providers';
import { HoverDetails } from './HoverDetails';

type WeatherOutput = NonNullable<Output['weather']>;

const ICONS: Record<WeatherOutput['status'], typeof Cloud> = {
  clear_day: Sun,
  clear_night: Moon,
  cloudy_day: CloudSun,
  cloudy_night: CloudMoon,
  light_rain_day: CloudDrizzle,
  light_rain_night: CloudDrizzle,
  heavy_rain_day: CloudRain,
  heavy_rain_night: CloudRain,
  snow_day: CloudSnow,
  snow_night: CloudSnow,
  thunder_day: CloudLightning,
  thunder_night: CloudLightning,
};

export function Weather(props: { weather: WeatherOutput; city: string | undefined }) {
  // Swaps the component when the status changes. Cloud covers a status we do not know.
  const Icon = dynamic(() => ICONS[props.weather.status] ?? Cloud);

  const details = () => {
    // 'light_rain_night' reads as 'Light rain'.
    const sky = props.weather.status.replace(/_(day|night)$/, '').replaceAll('_', ' ');
    return [
      props.city,
      sky.charAt(0).toUpperCase() + sky.slice(1),
      `Wind ${Math.round(props.weather.windSpeed)} km/h`,
      `${Math.round(props.weather.fahrenheitTemp)}°F`,
    ]
      .filter(Boolean)
      .join(' · ');
  };

  return (
    <span class="group flex items-center gap-1 text-ctp-blue">
      <HoverDetails text={details()} />
      <Icon size={14} />
      {Math.round(props.weather.celsiusTemp)}°C
    </span>
  );
}
