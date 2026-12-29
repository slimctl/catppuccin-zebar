import KeyboardIcon from '@lucide/solid/icons/keyboard';
import { Show } from 'solid-js';
import { isVisible } from '../state/preferences';
import { isNarrow } from '../state/screen';
import { cleanText } from '../utils/format';
import { Detail, HoverPanel } from './HoverPanel';

const Icon = () => <KeyboardIcon size={14} class="text-ctp-lavender accent-icons:text-accent" />;

export function Keyboard(props: { layout: string }) {
  return (
    // A narrow screen has no room for the layout name, so it moves into a panel.
    <Show
      when={isNarrow()}
      fallback={
        <span class="flex items-center gap-1" title="Keyboard layout">
          <Icon />
          <Show when={isVisible('keyboard.layout')}>{cleanText(props.layout)}</Show>
        </span>
      }
    >
      <HoverPanel title="Keyboard" label={<Icon />}>
        <Detail label="Layout" value={cleanText(props.layout)} />
      </HoverPanel>
    </Show>
  );
}
