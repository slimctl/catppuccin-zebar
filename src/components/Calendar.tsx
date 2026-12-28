import { For } from 'solid-js';
import { monthGrid } from '../utils/calendar';

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

/** The current month, with today highlighted. */
export function Calendar(props: { today: Date }) {
  return (
    <div class="grid grid-cols-7 justify-items-center gap-1 tabular-nums">
      <For each={WEEKDAYS}>{(name) => <span class="text-ctp-subtext0">{name}</span>}</For>
      <For each={monthGrid(props.today)}>
        {(day) => (
          <span
            class={[
              'flex size-6 items-center justify-center rounded-full',
              { 'bg-accent text-ctp-base': day === props.today.getDate() },
            ]}
          >
            {day}
          </span>
        )}
      </For>
    </div>
  );
}
