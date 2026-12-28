import Settings from '@lucide/solid/icons/settings';
import { createSignal, For, onCleanup, Show } from 'solid-js';
import { closePanel, isOpen, openPanel } from '../state/panel';
import { WIDGET_KEYS } from '../utils/settings';
import { CitySearch } from './CitySearch';
import { ThemeOptions } from './ThemeOptions';
import { WidgetSettings } from './WidgetSettings';

// Space between the bar, the panel and the bottom of the window.
const GAP = 8;

const TABS = { widgets: 'Widgets', theme: 'Theme' } as const;
type Tab = keyof typeof TABS;
const TAB_KEYS = Object.keys(TABS) as Tab[];

export function SettingsMenu() {
  const open = () => isOpen('settings');
  const [tab, setTab] = createSignal<Tab>('widgets');
  // Every tab stays mounted, only one is shown: ThemeOptions and CitySearch apply saved choices.
  const page = (name: Tab) => (tab() === name ? 'flex flex-col gap-3' : 'hidden');
  let root: HTMLDivElement | undefined;
  let panel: HTMLDivElement | undefined;

  const show = (next: boolean) => {
    if (next) openPanel('settings', (panel?.offsetHeight ?? 0) + GAP * 2, true);
    else closePanel('settings');
  };

  // Search results change the panel's height, and the window has to follow.
  const resizeObserver = new ResizeObserver(() => {
    if (open()) show(true);
  });

  // Close on Escape, on a click elsewhere in the window, or when another window gets focus.
  const onPointerDown = (event: PointerEvent) => {
    if (!root?.contains(event.target as Node)) show(false);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') show(false);
  };
  const onBlur = () => show(false);

  document.addEventListener('pointerdown', onPointerDown);
  document.addEventListener('keydown', onKeyDown);
  window.addEventListener('blur', onBlur);
  onCleanup(() => {
    document.removeEventListener('pointerdown', onPointerDown);
    document.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('blur', onBlur);
    resizeObserver.disconnect();
    closePanel('settings');
  });

  return (
    <div class="flex items-center" ref={(element) => (root = element)}>
      <button
        type="button"
        class={['cursor-pointer hover:text-accent', { 'text-accent': open() }]}
        title="Settings"
        aria-expanded={open() ? 'true' : 'false'}
        onClick={() => show(!open())}
      >
        <Settings size={14} />
      </button>

      {/* Always mounted: it is measured before opening, and it applies the theme and the city. */}
      <div
        ref={(element) => {
          panel = element;
          resizeObserver.observe(element);
        }}
        class={[
          'fixed top-(--bar-height,100vh) right-3 flex w-80 flex-col gap-3 rounded-2xl border border-ctp-surface0 bg-ctp-base p-4 text-ctp-text',
          open() ? 'visible' : 'invisible',
        ]}
      >
        <div class="flex gap-1 rounded-full bg-ctp-mantle p-1" role="tablist">
          <For each={TAB_KEYS}>
            {(name) => (
              <button
                type="button"
                role="tab"
                class={[
                  'h-6 flex-1 cursor-pointer rounded-full',
                  tab() === name ? 'bg-ctp-surface1' : 'text-ctp-subtext0 hover:text-accent',
                ]}
                aria-selected={tab() === name ? 'true' : 'false'}
                onClick={() => setTab(name)}
              >
                {TABS[name]}
              </button>
            )}
          </For>
        </div>

        <div class={page('widgets')}>
          <div class="flex flex-col gap-1">
            <For each={WIDGET_KEYS}>
              {(widget) => (
                <WidgetSettings widget={widget}>
                  <Show when={widget === 'weather'}>
                    <CitySearch />
                  </Show>
                </WidgetSettings>
              )}
            </For>
          </div>
        </div>

        <div class={page('theme')}>
          <ThemeOptions />
        </div>
      </div>
    </div>
  );
}
