import ChevronRight from '@lucide/solid/icons/chevron-right';
import type { JSX } from '@solidjs/web';
import { For, type ParentProps, Show } from 'solid-js';
import { isLocked, isVisible, toggle } from '../state/preferences';
import { partsOf, WIDGETS, type WidgetKey } from '../utils/settings';
import { Switch } from './ui/Switch';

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
        fallback={
          <button
            type="button"
            class="flex h-6 flex-1 cursor-pointer items-center pl-4 hover:text-accent"
            onClick={() => toggle(props.widget)}
          >
            {label()}
          </button>
        }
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
            {/* The margin reaches under the widget's own switch, so that all switches line up. */}
            <div class="-mr-10 flex flex-col">
              <For each={parts()}>
                {(part) => (
                  <button
                    type="button"
                    class="flex h-6 items-center justify-between text-ctp-subtext0 enabled:cursor-pointer enabled:hover:text-accent disabled:opacity-40"
                    disabled={!isVisible(props.widget) || isLocked(part.key)}
                    onClick={() => toggle(part.key)}
                  >
                    {isLocked(part.key) ? `${part.label} (always on here)` : part.label}
                    <Switch on={isVisible(part.key)} />
                  </button>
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
          class="hit-area flex cursor-pointer"
          onClick={() => toggle(props.widget)}
        >
          <Switch on={isVisible(props.widget)} />
        </button>
      </div>
    </div>
  );
}
