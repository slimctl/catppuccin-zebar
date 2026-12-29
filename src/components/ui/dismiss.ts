import { onCleanup } from 'solid-js';

/** Calls close on a click outside the element, on Escape, and when another window gets focus. */
export function closeOnOutside(element: () => HTMLElement | undefined, close: () => void) {
  const onPointerDown = (event: PointerEvent) => {
    if (!element()?.contains(event.target as Node)) close();
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') close();
  };

  document.addEventListener('pointerdown', onPointerDown);
  document.addEventListener('keydown', onKeyDown);
  window.addEventListener('blur', close);
  onCleanup(() => {
    document.removeEventListener('pointerdown', onPointerDown);
    document.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('blur', close);
  });
}
