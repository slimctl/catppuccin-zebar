import type { ParentProps } from 'solid-js';

/** One on/off choice in the settings panel. */
export function MenuOption(props: ParentProps<{ active: boolean; onClick: () => void }>) {
  return (
    <button
      type="button"
      class={[
        'h-6 cursor-pointer rounded-full px-3',
        props.active
          ? 'bg-accent text-ctp-base'
          : 'bg-ctp-surface0 text-ctp-subtext0 hover:bg-ctp-surface1',
      ]}
      aria-pressed={props.active ? 'true' : 'false'}
      onClick={() => props.onClick()}
    >
      {props.children}
    </button>
  );
}
