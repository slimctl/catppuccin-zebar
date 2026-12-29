import Settings from '@lucide/solid/icons/settings';
import { createSignal, For, onCleanup, Show } from 'solid-js';
import { closePanel, isOpen, openPanel } from '../state/panel';
import { WIDGET_KEYS } from '../utils/settings';
import { About } from './About';
import { CitySearch } from './CitySearch';
import { ClockFormats } from './ClockFormats';
import { ExitButton } from './ExitButton';
import { FeedbackButton } from './FeedbackButton';
import { SpeedLayout } from './SpeedLayout';
import { ThemeOptions } from './ThemeOptions';
import { closeOnOutside } from './ui/dismiss';
import { WidgetSettings } from './WidgetSettings';

const GAP = 8;

const TABS = { widgets: 'Widgets', theme: 'Theme', about: 'About' } as const;
type Tab = keyof typeof TABS;
const TAB_KEYS = Object.keys(TABS) as Tab[];

export function SettingsMenu() {
  const open = () => isOpen('settings');
  const [tab, setTab] = createSignal<Tab>('widgets');
  // Every tab stays mounted and only one is shown, so switching keeps what you had open.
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

  closeOnOutside(
    () => root,
    () => show(false),
  );
  onCleanup(() => {
    resizeObserver.disconnect();
    closePanel('settings');
  });

  return (
    <div class="flex items-center" ref={(element) => (root = element)}>
      <button
        type="button"
        class={[
          'hit-area flex size-5.5 cursor-pointer items-center justify-center rounded-full transition-colors',
          open()
            ? 'bg-ctp-surface1 text-accent'
            : 'text-ctp-lavender accent-icons:text-accent hover:bg-ctp-surface0',
        ]}
        title="Settings"
        onClick={() => show(!open())}
      >
        <Settings size={14} />
      </button>

      {/* Always mounted, so that its height can be measured before opening. */}
      <div
        ref={(element) => {
          panel = element;
          resizeObserver.observe(element);
        }}
        class={[
          'fixed top-(--bar-height,100vh) right-3 flex w-80 select-text flex-col gap-3 rounded-2xl border border-ctp-surface0 bg-ctp-base p-4 text-ctp-text',
          open() ? 'visible' : 'invisible',
        ]}
      >
        <div class="flex gap-1 rounded-full bg-ctp-mantle p-1">
          <For each={TAB_KEYS}>
            {(name) => (
              <button
                type="button"
                class={[
                  'h-6 flex-1 cursor-pointer rounded-full',
                  tab() === name ? 'bg-ctp-surface1' : 'text-ctp-subtext0 hover:text-accent',
                ]}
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
                  <Show when={widget === 'date'}>
                    <ClockFormats />
                  </Show>
                  <Show when={widget === 'network'}>
                    <SpeedLayout />
                  </Show>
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

        <div class={page('about')}>
          <About shown={open() && tab() === 'about'} />
        </div>

        <div class="flex gap-2">
          <FeedbackButton />
          <ExitButton />
        </div>
      </div>
    </div>
  );
}
