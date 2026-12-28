import { createEffect, For } from 'solid-js';
import {
  accent,
  background,
  flavor,
  setAccent,
  setBackground,
  setFlavor,
} from '../state/preferences';
import { ACCENTS, accentColor, BACKGROUNDS, FLAVORS } from '../utils/theme';
import { MenuOption } from './MenuOption';

/** Flavor, accent and background choices. Also applies them, so keep it mounted while the bar runs. */
export function ThemeOptions() {
  createEffect(flavor, (current) => {
    document.documentElement.className = current;
  });

  createEffect(accent, (current) => {
    document.documentElement.style.setProperty('--accent', accentColor(current));
  });

  return (
    <>
      <section class="flex flex-col gap-2">
        <h2 class="text-ctp-subtext0">Flavor</h2>
        <div class="flex flex-wrap gap-1">
          <For each={FLAVORS}>
            {(name) => (
              <MenuOption active={flavor() === name} onClick={() => setFlavor(name)}>
                <span class="capitalize">{name}</span>
              </MenuOption>
            )}
          </For>
        </div>
      </section>
      <section class="flex flex-col gap-2">
        <h2 class="text-ctp-subtext0">
          Accent: <span class="text-ctp-text capitalize">{accent()}</span>
        </h2>
        <div class="grid grid-cols-7 justify-items-center gap-2">
          <For each={ACCENTS}>
            {(name) => (
              <button
                type="button"
                class={[
                  'size-6 cursor-pointer rounded-full border-2',
                  accent() === name ? 'border-ctp-text' : 'border-transparent',
                ]}
                style={{ 'background-color': accentColor(name) }}
                title={name}
                aria-label={`${name} accent`}
                aria-pressed={accent() === name ? 'true' : 'false'}
                onClick={() => setAccent(name)}
              />
            )}
          </For>
        </div>
      </section>
      <section class="flex flex-col gap-2">
        <h2 class="text-ctp-subtext0">Background</h2>
        <div class="flex gap-1">
          <For each={BACKGROUNDS}>
            {(name) => (
              <MenuOption active={background() === name} onClick={() => setBackground(name)}>
                <span class="capitalize">{name}</span>
              </MenuOption>
            )}
          </For>
        </div>
      </section>
    </>
  );
}
