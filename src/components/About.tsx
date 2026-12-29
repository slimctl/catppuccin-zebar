import Star from '@lucide/solid/icons/star';
import { createEffect, createSignal } from 'solid-js';
import pack from '../../zpack.json';
import { memoryFootprint } from '../zebar/footprint';
import { openRepository } from '../zebar/links';
import { Detail } from './HoverPanel';

export function About(props: { shown: boolean }) {
  const [memory, setMemory] = createSignal('…');

  const measure = async () => {
    setMemory('…');
    try {
      const bytes = await memoryFootprint();
      setMemory(bytes ? `${Math.round(bytes / 1024 ** 2)} MB` : 'Unknown');
    } catch (error) {
      console.warn('Cannot measure memory:', error);
      setMemory('Unknown');
    }
  };

  // Only measured when you look, as it starts PowerShell.
  createEffect(
    () => props.shown,
    (shown) => {
      if (shown) measure();
    },
  );

  return (
    <>
      <p class="whitespace-normal text-ctp-subtext0">{pack.description}</p>
      <div class="flex flex-col gap-1">
        <Detail label="Version" value={pack.version} />
        <Detail label="Memory used" value={memory()} />
        <Detail label="Author" value="slimctl" />
        <Detail label="License" value="GPL-3.0" />
        <Detail label="Built with" value="Zebar, Solid, Lucide" />
        <Detail label="Colors" value="Catppuccin" />
      </div>
      <button
        type="button"
        class="flex h-6 cursor-pointer items-center justify-center gap-2 rounded-full bg-ctp-surface0 hover:text-accent"
        onClick={() =>
          openRepository().catch((error) => console.error('Cannot open the browser:', error))
        }
      >
        <Star size={12} />
        Star on GitHub
      </button>
    </>
  );
}
