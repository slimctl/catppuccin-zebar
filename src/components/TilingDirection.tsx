import Columns2 from '@lucide/solid/icons/columns-2';
import Rows2 from '@lucide/solid/icons/rows-2';
import { Show } from 'solid-js';
import type { Output } from '../zebar/providers';

export function TilingDirection(props: { glazewm: NonNullable<Output['glazewm']> }) {
  const size = 14;
  const glazewm = () => props.glazewm;
  return (
    <button
      type="button"
      class="hit-area flex size-5.5 cursor-pointer items-center justify-center rounded-full text-ctp-teal transition-colors accent-icons:text-accent hover:bg-ctp-surface0"
      title={`Tiling: ${glazewm().tilingDirection}`}
      onClick={() => glazewm().runCommand('toggle-tiling-direction')}
    >
      <Show when={glazewm().tilingDirection === 'horizontal'} fallback={<Rows2 size={size} />}>
        <Columns2 size={size} />
      </Show>
    </button>
  );
}
