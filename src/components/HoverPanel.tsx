import type { JSX } from '@solidjs/web';
import { onCleanup, type ParentProps } from 'solid-js';
import { closePanel, closePanelSoon, isOpen, openPanel } from '../state/panel';

const GAP = 8;
// Smallest distance to the right edge of the screen.
const MARGIN = 12;

export function HoverPanel(
  props: ParentProps<{
    title: string;
    label: JSX.Element;
    onWheel?: (event: WheelEvent) => void;
    onOpen?: () => void;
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
    props.onOpen?.();
  };

  // Content that arrives after opening makes the panel taller, and the window has to follow.
  const resizeObserver = new ResizeObserver(() => {
    if (isOpen(id()) && panel) openPanel(id(), panel.offsetHeight + GAP);
  });

  const hide = (event: MouseEvent) => {
    if (event.buttons === 0) return closePanelSoon(id());
    // Dragging (the volume slider) may leave the panel: decide when the button is released.
    const release = () => {
      if (!root?.matches(':hover')) closePanelSoon(id());
    };
    window.addEventListener('mouseup', release, { once: true });
  };

  onCleanup(() => {
    resizeObserver.disconnect();
    closePanel(id());
  });

  return (
    <span
      ref={(element) => (root = element)}
      class="flex items-center gap-1"
      onMouseEnter={show}
      onMouseLeave={hide}
      onWheel={(event) => props.onWheel?.(event)}
    >
      {props.label}
      {/* Always mounted, so that its height can be measured before opening. */}
      <div
        ref={(element) => {
          panel = element;
          resizeObserver.observe(element);
        }}
        class={[
          'fixed top-(--bar-height,100vh) flex w-60 select-text flex-col gap-2 rounded-2xl border border-ctp-surface0 bg-ctp-base p-3 text-ctp-text',
          isOpen(props.title) ? 'visible' : 'invisible',
        ]}
      >
        <h2 class="text-ctp-subtext0">{props.title}</h2>
        {props.children}
      </div>
    </span>
  );
}

export function Detail(props: { label: string; value: string }) {
  return (
    <div class="flex justify-between gap-3">
      <span class="text-ctp-subtext0">{props.label}</span>
      <span class="truncate">{props.value}</span>
    </div>
  );
}
