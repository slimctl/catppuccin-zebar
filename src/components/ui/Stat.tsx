import type { LucideIcon } from '@lucide/solid';
import { dynamic } from '@solidjs/web';
import { Show } from 'solid-js';
import { iconClass, type Level, warningClass } from '../../utils/warning';

export function Stat(props: {
  icon: LucideIcon;
  color: string;
  level: Level;
  value: string | false;
}) {
  const Icon = dynamic(() => props.icon);

  return (
    <>
      <Icon size={14} class={iconClass(props.level, `${props.color} accent-icons:text-accent`)} />
      <Show when={props.value}>
        <span class={['min-w-[3ch] tabular-nums', warningClass(props.level)]}>{props.value}</span>
      </Show>
    </>
  );
}
