import Power from '@lucide/solid/icons/power';
import { createSignal, onCleanup } from 'solid-js';
import { exitZebar } from '../zebar/exit';

// How long the button waits for the second click.
const CONFIRM_MS = 4000;

/** Quits Zebar on the second click, so that one stray click does not. */
export function ExitButton() {
  const [confirming, setConfirming] = createSignal(false);
  let timer: ReturnType<typeof setTimeout> | undefined;
  onCleanup(() => clearTimeout(timer));

  const onClick = () => {
    if (confirming()) {
      exitZebar().catch((error) => console.error('Cannot exit Zebar:', error));
      return;
    }
    setConfirming(true);
    timer = setTimeout(() => setConfirming(false), CONFIRM_MS);
  };

  return (
    <button
      type="button"
      class={[
        'flex h-6 cursor-pointer items-center justify-center gap-2 rounded-full',
        confirming() ? 'bg-ctp-red text-ctp-base' : 'bg-ctp-surface0 hover:text-ctp-red',
      ]}
      onClick={onClick}
    >
      <Power size={12} />
      {confirming() ? 'Click again to exit' : 'Exit Zebar'}
    </button>
  );
}
