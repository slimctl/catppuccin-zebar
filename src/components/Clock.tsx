import { Show } from 'solid-js';
import { isVisible } from '../state/preferences';
import { Calendar } from './Calendar';
import { HoverPanel } from './HoverPanel';

export function Clock(props: { formatted: string; now: number }) {
  // The provider's format puts two spaces between the date and the time.
  const parts = () => props.formatted.split('  ');
  const today = () => new Date(props.now);
  const month = () => today().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

  return (
    <Show when={isVisible('date.day') || isVisible('date.time')}>
      <HoverPanel
        title={month()}
        label={
          <time class="flex items-center gap-2">
            <Show when={isVisible('date.day')}>
              {/* Softer than the time, which is what you usually look for. */}
              <span class="text-ctp-subtext0 latte:text-ctp-subtext1">{parts()[0]}</span>
            </Show>
            <Show when={isVisible('date.time')}>
              <span>{parts()[1]}</span>
            </Show>
          </time>
        }
      >
        <Calendar today={today()} />
      </HoverPanel>
    </Show>
  );
}
