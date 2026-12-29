import type { ParentProps } from 'solid-js';

/** A button inside a panel that does something, such as opening Windows settings. */
export function ActionButton(props: ParentProps<{ onClick: () => void }>) {
  return (
    <button
      type="button"
      class="h-6 cursor-pointer rounded-full bg-ctp-surface0 px-3 hover:text-accent"
      onClick={() => props.onClick()}
    >
      {props.children}
    </button>
  );
}
