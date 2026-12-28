import ChevronRight from '@lucide/solid/icons/chevron-right';
import type { JSX } from '@solidjs/web';
import { For, type ParentProps, Show } from 'solid-js';
import { isVisible, toggle } from '../state/preferences';
import { partsOf, WIDGETS, type WidgetKey } from '../utils/settings';
import { MenuOption } from './MenuOption';

/**
 * One widget in the settings panel: an on/off switch, and a section that opens with its options.
 * Extra settings, such as the weather city, go in as children of a widget that has parts.
 */
export function WidgetSettings(props: ParentProps<{ widget: WidgetKey }>): JSX.Element {
  const label = () => WIDGETS[props.widget].label;
  const parts = () => partsOf(props.widget);

  return (
    <div class="flex items-start gap-2">
      <Show
        when={parts().length > 0}
        fallback={<span class="flex h-6 flex-1 items-center pl-4">{label()}</span>}
      >
        {/* Sharing a name makes the browser keep only one section open. */}
        <details name="widget" class="group min-w-0 flex-1">
          {/* The layout sits on the span: Zebar's own stylesheet overrides a summary's display. */}
          <summary class="cursor-pointer list-none hover:text-accent">
            <span class="flex h-6 items-center gap-1">
              <ChevronRight size={12} class="transition-transform group-open:rotate-90" />
              {label()}
            </span>
          </summary>
          <div class="flex flex-col gap-2 py-2 pl-4">
            <div class="flex flex-wrap gap-1">
              <For each={parts()}>
                {(part) => (
                  <MenuOption active={isVisible(part.key)} onClick={() => toggle(part.key)}>
                    {part.label}
                  </MenuOption>
                )}
              </For>
            </div>
            {props.children}
          </div>
        </details>
      </Show>
      {/* The wrapper is as tall as a row, so the switch stays level with the name. */}
      <div class="flex h-6 items-center">
        <button
          type="button"
          role="switch"
          aria-checked={isVisible(props.widget) ? 'true' : 'false'}
          aria-label={`Show ${label()}`}
          class={[
            'flex h-4 w-8 cursor-pointer items-center rounded-full px-0.5',
            isVisible(props.widget) ? 'bg-accent' : 'bg-ctp-surface1',
          ]}
          onClick={() => toggle(props.widget)}
        >
          <span
            class={[
              'size-3 rounded-full transition-transform',
              isVisible(props.widget) ? 'translate-x-4 bg-ctp-base' : 'bg-ctp-subtext0',
            ]}
          />
        </button>
      </div>
    </div>
  );
}
