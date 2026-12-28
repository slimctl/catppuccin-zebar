import KeyboardIcon from '@lucide/solid/icons/keyboard';
import { Show } from 'solid-js';
import { isVisible } from '../state/preferences';
import { cleanText } from '../utils/format';

export function Keyboard(props: { layout: string }) {
  return (
    <span class="flex items-center gap-1" title="Keyboard layout">
      <KeyboardIcon size={14} class="text-ctp-lavender accent-icons:text-accent" />
      <Show when={isVisible('keyboard.layout')}>{cleanText(props.layout)}</Show>
    </span>
  );
}
