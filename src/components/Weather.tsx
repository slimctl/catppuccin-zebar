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
import { createSignal, For, Show } from 'solid-js';
import { isVisible } from '../state/preferences';
import { forecastUrl, toForecast, weekday } from '../utils/forecast';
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

const FORECAST_MAX_AGE_MS = 60 * 60 * 1000;

function Day(props: { day: ReturnType<typeof toForecast>[number] }) {
  const Icon = dynamic(() => LOOKS[props.day.status].icon);

  return (
    <div class="flex items-center gap-2">
      <span class="w-8 text-ctp-subtext0">{weekday(props.day.date)}</span>
      <Icon size={14} class={`${LOOKS[props.day.status].color} accent-icons:text-accent`} />
      <span class="ml-auto tabular-nums">{props.day.max}°</span>
      <span class="w-8 text-right text-ctp-subtext0 tabular-nums">{props.day.min}°</span>
    </div>
  );
}

export function Weather(props: {
  weather: WeatherOutput;
  city: string | undefined;
  place: { latitude: number; longitude: number } | undefined;
}) {
  const [forecast, setForecast] = createSignal<ReturnType<typeof toForecast>>([]);
  let fetched = { url: '', at: 0 };

  // Only asked when the panel opens, and then at most once an hour for the same place.
  const loadForecast = async () => {
    if (!props.place) return;
    const url = forecastUrl(props.place.latitude, props.place.longitude);
    if (url === fetched.url && Date.now() - fetched.at < FORECAST_MAX_AGE_MS) return;

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Forecast failed: ${response.status}`);
      setForecast(toForecast(await response.json()));
      fetched = { url, at: Date.now() };
    } catch (error) {
      console.warn(error);
      // Better no forecast than the one for another place.
      setForecast([]);
    }
  };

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
      onOpen={loadForecast}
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
      <Show when={forecast().length}>
        <div class="flex flex-col gap-2 border-ctp-surface0 border-t pt-2">
          <For each={forecast()}>{(day) => <Day day={day} />}</For>
        </div>
      </Show>
    </HoverPanel>
  );
}
