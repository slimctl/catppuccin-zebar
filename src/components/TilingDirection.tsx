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
      class="hit-area group cursor-pointer text-ctp-teal accent-icons:text-accent"
      title={`Tiling: ${glazewm().tilingDirection}`}
      onClick={() => glazewm().runCommand('toggle-tiling-direction')}
    >
      <span class="hover-circle">
        <Show when={glazewm().tilingDirection === 'horizontal'} fallback={<Rows2 size={size} />}>
          <Columns2 size={size} />
        </Show>
      </span>
    </button>
  );
}
