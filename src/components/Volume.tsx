import Volume1 from '@lucide/solid/icons/volume-1';
import Volume2 from '@lucide/solid/icons/volume-2';
import VolumeX from '@lucide/solid/icons/volume-x';
import { dynamic } from '@solidjs/web';
import type { Output } from '../zebar/providers';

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
    <div
      class={[
        'group flex items-center gap-1',
        props.device.isMuted ? 'text-ctp-overlay1' : 'text-ctp-pink',
      ]}
      onWheel={onWheel}
    >
      {/* Comes first, so the pill grows leftwards. group-active keeps it open while dragging. */}
      <div class="-mr-1 flex max-w-0 items-center gap-2 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 group-hover:mr-1 group-hover:max-w-80 group-hover:opacity-100 group-active:mr-1 group-active:max-w-80 group-active:opacity-100">
        <span class="max-w-24 truncate text-ctp-subtext0 2xl:max-w-40">{props.device.name}</span>
        <input
          type="range"
          class="volume-slider w-24"
          style={{ '--level': `${props.device.volume}%` }}
          min="0"
          max="100"
          step={STEP}
          value={props.device.volume}
          aria-label="Volume"
          onInput={(event) => props.audio.setVolume(event.currentTarget.valueAsNumber)}
        />
      </div>
      <button
        type="button"
        class="flex cursor-pointer items-center gap-1 hover:text-accent"
        aria-label="Mute or unmute"
        onClick={() => props.audio.setMute(!props.device.isMuted)}
      >
        <Icon size={14} />
        <span class="min-w-[3ch] tabular-nums">{Math.round(props.device.volume)}%</span>
      </button>
    </div>
  );
}
