import CalendarDays from '@lucide/solid/icons/calendar-days';
import { Show } from 'solid-js';
import { dateFormat, isVisible, timeFormat } from '../state/preferences';
import { formatDate, formatTime } from '../utils/clock';
import { Calendar } from './Calendar';
import { Panel } from './Panel';

export function Clock(props: { now: number }) {
  const today = () => new Date(props.now);
  const month = () => today().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

  return (
    <Show when={isVisible('date.day') || isVisible('date.time')}>
      <Panel
        title={month()}
        icon={<CalendarDays size={14} class="text-ctp-lavender accent-icons:text-accent" />}
        label={
          <time class="flex items-center gap-2">
            <Show when={isVisible('date.day')}>
              {/* Softer than the time, which is what you usually look for. */}
              <span class="text-ctp-subtext0 latte:text-ctp-subtext1">
                {formatDate(today(), dateFormat())}
              </span>
            </Show>
            <Show when={isVisible('date.time')}>
              <span>{formatTime(today(), timeFormat())}</span>
            </Show>
          </time>
        }
      >
        <Calendar today={today()} />
      </Panel>
    </Show>
  );
}
