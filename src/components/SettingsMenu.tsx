import Settings from '@lucide/solid/icons/settings';
import { For, onCleanup } from 'solid-js';
import { closePanel, isOpen, openPanel } from '../state/panel';
import { isVisible, toggle } from '../state/preferences';
import { TOGGLE_KEYS, TOGGLES } from '../utils/settings';
import { CitySearch } from './CitySearch';
import { MenuOption } from './MenuOption';
import { ThemeOptions } from './ThemeOptions';

// Space between the bar, the panel and the bottom of the window.
const GAP = 8;

export function SettingsMenu() {
  const open = () => isOpen('settings');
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
        <section class="flex flex-col gap-2">
          <h2 class="text-ctp-subtext0">Show in bar</h2>
          <div class="flex flex-wrap gap-1">
            <For each={TOGGLE_KEYS}>
              {(key) => (
                <MenuOption active={isVisible(key)} onClick={() => toggle(key)}>
                  {TOGGLES[key]}
                </MenuOption>
              )}
            </For>
          </div>
        </section>
        <ThemeOptions />
        <CitySearch />
      </div>
    </div>
  );
}
