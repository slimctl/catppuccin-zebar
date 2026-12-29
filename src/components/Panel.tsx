import type { JSX } from '@solidjs/web';
import { onCleanup, type ParentProps } from 'solid-js';
import { closePanel, isOpen, openPanel, switchPanel } from '../state/panel';
import { panelRight } from '../utils/position';
import { closeOnOutside } from './ui/dismiss';

const GAP = 8;

/** A bar item that opens a panel when clicked. */
export function Panel(
  props: ParentProps<{
    title: string;
    /** Shown across from the title. */
    icon: JSX.Element;
    label: JSX.Element;
    onWheel?: (event: WheelEvent) => void;
    onOpen?: () => void;
  }>,
) {
  let root: HTMLSpanElement | undefined;
  let panel: HTMLDivElement | undefined;
  const id = () => props.title;

  // Puts the panel under its item, and returns the room it needs below the bar.
  const place = () => {
    if (!root || !panel) return 0;
    const item = root.getBoundingClientRect();
    panel.style.right = `${panelRight(item.left, item.right, panel.offsetWidth, window.innerWidth)}px`;
    return panel.offsetHeight + GAP;
  };

  const onClick = () => {
    if (isOpen(id())) return closePanel(id());
    openPanel(id(), place());
    props.onOpen?.();
  };

  const onMouseEnter = () => {
    if (switchPanel(id(), place())) props.onOpen?.();
  };

  // Content that arrives after opening makes the panel taller, and the window has to follow.
  const resizeObserver = new ResizeObserver(() => {
    if (isOpen(id()) && panel) openPanel(id(), panel.offsetHeight + GAP);
  });

  closeOnOutside(
    () => root,
    () => closePanel(id()),
  );
  onCleanup(() => {
    resizeObserver.disconnect();
    closePanel(id());
  });

  return (
    <span
      ref={(element) => (root = element)}
      // The margin gives the highlight room without moving anything.
      class="-mx-1.5 flex items-center"
      onMouseEnter={onMouseEnter}
      onWheel={(event) => props.onWheel?.(event)}
    >
      <button
        type="button"
        class={[
          'hit-area flex h-6 cursor-pointer items-center gap-1 rounded-full px-1.5 transition-colors',
          isOpen(props.title) ? 'bg-ctp-surface1' : 'hover:bg-ctp-surface0',
        ]}
        onClick={onClick}
      >
        {props.label}
      </button>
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
        <h2 class="flex items-center justify-between text-ctp-subtext0">
          {props.title}
          {props.icon}
        </h2>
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
