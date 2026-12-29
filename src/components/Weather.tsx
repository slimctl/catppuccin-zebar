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
import { Show } from 'solid-js';
import { isVisible } from '../state/preferences';
import type { Output } from '../zebar/providers';
import { Detail, HoverPanel } from './HoverPanel';

type WeatherOutput = NonNullable<Output['weather']>;

// Yellow and red are left out: they mean a warning elsewhere in the bar.
const LOOKS: Record<WeatherOutput['status'], { icon: typeof Cloud; color: string }> = {
  clear_day: { icon: Sun, color: 'text-ctp-peach' },
  clear_night: { icon: Moon, color: 'text-ctp-lavender' },
  cloudy_day: { icon: CloudSun, color: 'text-ctp-sky' },
  cloudy_night: { icon: CloudMoon, color: 'text-ctp-sky' },
  light_rain_day: { icon: CloudDrizzle, color: 'text-ctp-sapphire' },
  light_rain_night: { icon: CloudDrizzle, color: 'text-ctp-sapphire' },
  heavy_rain_day: { icon: CloudRain, color: 'text-ctp-blue' },
  heavy_rain_night: { icon: CloudRain, color: 'text-ctp-blue' },
  snow_day: { icon: CloudSnow, color: 'text-ctp-teal' },
  snow_night: { icon: CloudSnow, color: 'text-ctp-teal' },
  thunder_day: { icon: CloudLightning, color: 'text-ctp-mauve' },
  thunder_night: { icon: CloudLightning, color: 'text-ctp-mauve' },
};
// For a status we do not know.
const UNKNOWN = { icon: Cloud, color: 'text-ctp-sky' };

export function Weather(props: { weather: WeatherOutput; city: string | undefined }) {
  const look = () => LOOKS[props.weather.status] ?? UNKNOWN;
  const Icon = dynamic(() => look().icon);

  // 'light_rain_night' reads as 'Light rain'.
  const sky = () => {
    const words = props.weather.status.replace(/_(day|night)$/, '').replaceAll('_', ' ');
    return words.charAt(0).toUpperCase() + words.slice(1);
  };

  return (
    <HoverPanel
      title="Weather"
      label={
        <>
          <Icon size={14} class={`${look().color} accent-icons:text-accent`} />
          <Show when={isVisible('weather.temperature')}>
            {Math.round(props.weather.celsiusTemp)}°C
          </Show>
        </>
      }
    >
      <Show when={props.city}>{(city) => <Detail label="City" value={city()} />}</Show>
      <Detail label="Temperature" value={`${Math.round(props.weather.celsiusTemp)}°C`} />
      <Detail label="Sky" value={sky()} />
      <Detail label="Wind" value={`${Math.round(props.weather.windSpeed)} km/h`} />
    </HoverPanel>
  );
}
