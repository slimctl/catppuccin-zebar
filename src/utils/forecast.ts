import type { WeatherStatus } from 'zebar';

const DAYS_AHEAD = 4;

export function forecastUrl(latitude: number, longitude: number): string {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    daily: 'weather_code,temperature_2m_max,temperature_2m_min',
    timezone: 'auto',
    forecast_days: String(DAYS_AHEAD + 1),
  });
  return `https://api.open-meteo.com/v1/forecast?${params}`;
}

export type ForecastResponse = {
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
};

// The same ranges of WMO weather codes as Zebar uses, so that both show the same icon.
function statusOf(code: number): WeatherStatus {
  if (code === 0) return 'clear_day';
  if (code <= 50) return 'cloudy_day';
  if (code <= 62) return 'light_rain_day';
  if (code <= 70) return 'heavy_rain_day';
  if (code <= 79) return 'snow_day';
  if (code <= 84) return 'heavy_rain_day';
  if (code <= 94) return 'snow_day';
  return 'thunder_day';
}

/** The days after today, in Celsius. */
export function toForecast({ daily }: ForecastResponse) {
  return daily.time.slice(1).map((date, index) => ({
    date,
    status: statusOf(daily.weather_code[index + 1] ?? 0),
    max: Math.round(daily.temperature_2m_max[index + 1] ?? 0),
    min: Math.round(daily.temperature_2m_min[index + 1] ?? 0),
  }));
}

/** 'Wed' for '2026-12-30'. */
export const weekday = (date: string) =>
  // Without a time, a date is read as midnight UTC, which can be the day before.
  new Date(`${date}T00:00`).toLocaleDateString('en-GB', { weekday: 'short' });
