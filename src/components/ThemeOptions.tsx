import { For } from 'solid-js';
import {
  accent,
  background,
  flavor,
  iconColors,
  setAccent,
  setBackground,
  setFlavor,
  setIconColors,
} from '../state/preferences';
import { ACCENTS, accentColor, BACKGROUNDS, FLAVORS, ICON_COLORS } from '../utils/theme';
import { FontSearch } from './FontSearch';
import { MenuOption } from './MenuOption';
import { Section } from './ui/Section';

/** Flavor, accent, icon color and background choices. */
export function ThemeOptions() {
  return (
    <>
      <Section title="Flavor">
        <div class="flex flex-wrap gap-1">
          <For each={FLAVORS}>
            {(name) => (
              <MenuOption active={flavor() === name} onClick={() => setFlavor(name)}>
                <span class="capitalize">{name}</span>
              </MenuOption>
            )}
          </For>
        </div>
      </Section>
      <Section
        title={
          <>
            Accent: <span class="text-ctp-text capitalize">{accent()}</span>
          </>
        }
      >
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
                onClick={() => setAccent(name)}
              />
            )}
          </For>
        </div>
      </Section>
      <Section title="Icons">
        <div class="flex gap-1">
          <For each={ICON_COLORS}>
            {(name) => (
              <MenuOption active={iconColors() === name} onClick={() => setIconColors(name)}>
                <span class="capitalize">{name}</span>
              </MenuOption>
            )}
          </For>
        </div>
      </Section>
      <Section title="Background">
        <div class="flex gap-1">
          <For each={BACKGROUNDS}>
            {(name) => (
              <MenuOption active={background() === name} onClick={() => setBackground(name)}>
                <span class="capitalize">{name}</span>
              </MenuOption>
            )}
          </For>
        </div>
      </Section>
      <FontSearch />
    </>
  );
}
