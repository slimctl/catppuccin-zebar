import { createEffect } from 'solid-js';
import { accentColor } from '../utils/theme';
import { setWeatherLocation } from '../zebar/providers';
import { accent, city, flavor, iconColors } from './preferences';

/** Puts the saved choices into effect and follows later changes. Call once, from App. */
export function applyPreferences() {
  createEffect(flavor, (current) => {
    document.documentElement.className = current;
  });

  createEffect(accent, (current) => {
    document.documentElement.style.setProperty('--accent', accentColor(current));
  });

  createEffect(iconColors, (current) => {
    document.documentElement.dataset.icons = current;
  });

  createEffect(city, (current) => {
    setWeatherLocation(current);
  });
}
