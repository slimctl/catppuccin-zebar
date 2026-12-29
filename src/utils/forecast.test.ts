import { describe, expect, it } from 'vitest';
import pack from '../../zpack.json';
import { forecastUrl, toForecast, weekday } from './forecast';

const response = {
  daily: {
    time: ['2026-12-29', '2026-12-30', '2026-12-31'],
    weather_code: [0, 61, 85],
    temperature_2m_max: [10.7, 10.8, 5.2],
    temperature_2m_min: [8.4, 5.7, -0.6],
  },
};

describe('forecastUrl', () => {
  it('asks for the daily weather at a place', () => {
    const url = new URL(forecastUrl(52.37, 4.89));
    expect(url.host).toBe('api.open-meteo.com');
    expect(url.searchParams.get('latitude')).toBe('52.37');
    expect(url.searchParams.get('longitude')).toBe('4.89');
    // Today and the four days after it.
    expect(url.searchParams.get('forecast_days')).toBe('5');
  });
});

describe('caching', () => {
  // Zebar reuses responses from other sites, for seven days unless a rule says otherwise.
  it('keeps a forecast for an hour at most', () => {
    const url = forecastUrl(52.37, 4.89);
    const rules: { urlRegex: string; duration: number }[] = pack.widgets[0]?.caching.rules ?? [];
    const rule = rules.find(({ urlRegex }) => new RegExp(urlRegex).test(url));

    expect(rule?.duration).toBe(60 * 60);
  });
});

describe('toForecast', () => {
  it('leaves out today and rounds the temperatures', () => {
    expect(toForecast(response)).toEqual([
      { date: '2026-12-30', status: 'light_rain_day', max: 11, min: 6 },
      { date: '2026-12-31', status: 'snow_day', max: 5, min: -1 },
    ]);
  });

  it('reads weather codes as Zebar does', () => {
    const codes = [0, 3, 51, 63, 71, 80, 86, 95];
    const days = toForecast({
      daily: {
        time: ['today', ...codes.map(String)],
        weather_code: [0, ...codes],
        temperature_2m_max: [],
        temperature_2m_min: [],
      },
    });
    expect(days.map((day) => day.status)).toEqual([
      'clear_day',
      'cloudy_day',
      'light_rain_day',
      'heavy_rain_day',
      'snow_day',
      'heavy_rain_day',
      'snow_day',
      'thunder_day',
    ]);
  });
});

describe('weekday', () => {
  it('names the day of a date', () => {
    expect(weekday('2026-12-30')).toBe('Wed');
  });
});
