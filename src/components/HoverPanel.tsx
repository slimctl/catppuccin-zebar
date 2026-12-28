import type { JSX } from '@solidjs/web';
import { onCleanup, type ParentProps } from 'solid-js';
import { closePanel, closePanelSoon, isOpen, openPanel } from '../state/panel';

// Space below the panel.
const GAP = 8;
// Smallest distance to the right edge of the screen.
const MARGIN = 12;

/** A bar item that shows a panel below itself while the mouse is over either of them. */
export function HoverPanel(
  props: ParentProps<{
    title: string;
    label: JSX.Element;
    class: string;
    onWheel?: (event: WheelEvent) => void;
  }>,
) {
  let root: HTMLSpanElement | undefined;
  let panel: HTMLDivElement | undefined;
  const id = () => props.title;

  const show = () => {
    if (!root || !panel) return;
    const right = window.innerWidth - root.getBoundingClientRect().right;
    panel.style.right = `${Math.max(right, MARGIN)}px`;
    openPanel(id(), panel.offsetHeight + GAP);
  };

  const hide = (event: MouseEvent) => {
    if (event.buttons === 0) return closePanelSoon(id());
    // Dragging (the volume slider) may leave the panel: decide when the button is released.
    const release = () => {
      if (!root?.matches(':hover')) closePanelSoon(id());
    };
    window.addEventListener('mouseup', release, { once: true });
  };

  onCleanup(() => closePanel(id()));

  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset is for form fields, not a bar item.
    <span
      ref={(element) => (root = element)}
      role="group"
      aria-label={props.title}
      class={['flex items-center gap-1', props.class]}
      onMouseEnter={show}
      onMouseLeave={hide}
      onWheel={(event) => props.onWheel?.(event)}
    >
      {props.label}
      {/* Always mounted, so that its height can be measured before opening. */}
      <div
        ref={(element) => (panel = element)}
        class={[
          'fixed top-(--bar-height,100vh) flex w-60 flex-col gap-2 rounded-2xl border border-ctp-surface0 bg-ctp-base p-3 text-ctp-text',
          isOpen(props.title) ? 'visible' : 'invisible',
        ]}
      >
        <h2 class="text-ctp-subtext0">{props.title}</h2>
        {props.children}
      </div>
    </span>
  );
}

/** A label and value row inside a panel. */
export function Detail(props: { label: string; value: string }) {
  return (
    <div class="flex justify-between gap-3">
      <span class="text-ctp-subtext0">{props.label}</span>
      <span class="truncate">{props.value}</span>
    </div>
  );
}
