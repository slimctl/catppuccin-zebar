import Volume1 from '@lucide/solid/icons/volume-1';
import Volume2 from '@lucide/solid/icons/volume-2';
import VolumeX from '@lucide/solid/icons/volume-x';
import { dynamic } from '@solidjs/web';
import { Show } from 'solid-js';
import { isVisible } from '../state/preferences';
import type { Output } from '../zebar/providers';
import { HoverPanel } from './HoverPanel';

const STEP = 2;

type Audio = NonNullable<Output['audio']>;

export function Volume(props: {
  audio: Audio;
  device: NonNullable<Audio['defaultPlaybackDevice']>;
}) {
  const Icon = dynamic(() => {
    if (props.device.isMuted || props.device.volume === 0) return VolumeX;
    return props.device.volume < 50 ? Volume1 : Volume2;
  });

  // Scrolling up raises the volume.
  const onWheel = (event: WheelEvent) => {
    const next = props.device.volume - Math.sign(event.deltaY) * STEP;
    props.audio.setVolume(Math.min(Math.max(next, 0), 100));
  };

  return (
    <HoverPanel
      title="Volume"
      onWheel={onWheel}
      label={
        <button
          type="button"
          class="hit-area group flex cursor-pointer items-center gap-1.5"
          onClick={() => props.audio.setMute(!props.device.isMuted)}
        >
          <span class="hover-circle">
            <Icon
              size={14}
              class={
                props.device.isMuted
                  ? 'text-ctp-overlay1'
                  : 'text-ctp-pink accent-icons:text-accent'
              }
            />
          </span>
          <Show when={isVisible('volume.percent')}>
            <span class="min-w-[3ch] tabular-nums">{Math.round(props.device.volume)}%</span>
          </Show>
        </button>
      }
    >
      <span class="truncate">{props.device.name}</span>
      <input
        type="range"
        class="volume-slider w-full"
        style={{ '--level': `${props.device.volume}%` }}
        min="0"
        max="100"
        step={STEP}
        value={props.device.volume}
        onInput={(event) => props.audio.setVolume(event.currentTarget.valueAsNumber)}
      />
    </HoverPanel>
  );
}
