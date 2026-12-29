import type { LucideIcon } from '@lucide/solid';
import { dynamic } from '@solidjs/web';
import { type ParentProps, Show } from 'solid-js';
import { statStyle } from '../../state/preferences';
import { iconClass, type Level, warningClass } from '../../utils/warning';

/** A small name above its value, used in place of an icon. */
export function Named(props: ParentProps<{ name: string | undefined; color: string }>) {
  return (
    <span class="flex flex-col text-left text-[11px] leading-[11px]">
      <span class={['text-[9px]', props.color]}>{props.name}</span>
      {props.children}
    </span>
  );
}

export function Stat(props: {
  icon: LucideIcon;
  color: string;
  level: Level;
  value: string | false;
  /** A short name that can replace the icon, above the value. */
  name?: string;
}) {
  const Icon = dynamic(() => props.icon);
  const named = () => statStyle() === 'text' && props.name;
  // The name takes over the icon's color, so that warnings and the Icons setting still work.
  const color = () => iconClass(props.level, `${props.color} accent-icons:text-accent`);
  const value = () => (
    <Show when={props.value}>
      <span class={['min-w-[3ch] tabular-nums', warningClass(props.level)]}>{props.value}</span>
    </Show>
  );

  return (
    <Show
      when={named()}
      fallback={
        <>
          <Icon size={14} class={color()} />
          {value()}
        </>
      }
    >
      <Named name={props.name} color={color()}>
        {value()}
      </Named>
    </Show>
  );
}
