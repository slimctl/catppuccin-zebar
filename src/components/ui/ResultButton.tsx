import type { JSX } from '@solidjs/web';
import type { ParentProps } from 'solid-js';

/** One clickable search result. */
export function ResultButton(
  props: ParentProps<{ onClick: () => void; style?: JSX.CSSProperties }>,
) {
  return (
    <button
      type="button"
      class="cursor-pointer truncate text-left hover:text-accent"
      style={props.style}
      onClick={() => props.onClick()}
    >
      {props.children}
    </button>
  );
}
