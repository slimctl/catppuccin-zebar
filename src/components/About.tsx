import Star from '@lucide/solid/icons/star';
import pack from '../../zpack.json';
import { openRepository } from '../zebar/links';
import { Detail } from './HoverPanel';

export function About() {
  return (
    <>
      <p class="whitespace-normal text-ctp-subtext0">{pack.description}</p>
      <div class="flex flex-col gap-1">
        <Detail label="Version" value={pack.version} />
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
