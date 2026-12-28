import { Show } from 'solid-js';
import { isVisible } from '../state/preferences';

export function Clock(props: { formatted: string }) {
  // The provider's format puts two spaces between the date and the time.
  const parts = () => props.formatted.split('  ');

  return (
    <Show when={isVisible('date.day') || isVisible('date.time')}>
      <time class="pill">
        <Show when={isVisible('date.day')}>
          <span>{parts()[0]}</span>
        </Show>
        <Show when={isVisible('date.time')}>
          <span>{parts()[1]}</span>
        </Show>
      </time>
    </Show>
  );
}
