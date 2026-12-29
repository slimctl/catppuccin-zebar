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
  setStatStyle,
  statStyle,
} from '../state/preferences';
import {
  ACCENTS,
  accentColor,
  BACKGROUNDS,
  FLAVORS,
  ICON_COLORS,
  STAT_STYLES,
} from '../utils/theme';
import { FontSearch } from './FontSearch';
import { Choices } from './ui/Choices';
import { Section } from './ui/Section';

export function ThemeOptions() {
  return (
    <>
      <Choices title="Flavor" options={FLAVORS} value={flavor()} onChoose={setFlavor} />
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
      <Choices title="Icons" options={ICON_COLORS} value={iconColors()} onChoose={setIconColors} />
      <Choices title="Stats" options={STAT_STYLES} value={statStyle()} onChoose={setStatStyle} />
      <Choices
        title="Background"
        options={BACKGROUNDS}
        value={background()}
        onChoose={setBackground}
      />
      <FontSearch />
    </>
  );
}
