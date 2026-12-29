import Pause from '@lucide/solid/icons/pause';
import Play from '@lucide/solid/icons/play';
import SkipBack from '@lucide/solid/icons/skip-back';
import SkipForward from '@lucide/solid/icons/skip-forward';
import { Show } from 'solid-js';
import { isVisible } from '../state/preferences';
import { createSong } from '../state/song';
import { formatTime } from '../utils/format';
import type { Output } from '../zebar/providers';

export function NowPlaying(props: { media: NonNullable<Output['media']> }) {
  const { session, waiting, position, progress } = createSong(() => props.media.currentSession);

  return (
    <Show when={session()}>
      {/* A div, because a button cannot contain other buttons. */}
      <div class={['pill relative transition-opacity', { 'opacity-50': waiting() }]}>
        <Show when={isVisible('media.skip')}>
          <button
            type="button"
            class="cursor-pointer text-ctp-mauve accent-icons:text-accent hover:text-accent"
            title="Previous"
            onClick={() => props.media.previous()}
          >
            <SkipBack size={14} />
          </button>
        </Show>
        <button
          type="button"
          class="group flex cursor-pointer items-center gap-2 hover:text-accent"
          title="Play or pause"
          onClick={() => props.media.togglePlayPause()}
        >
          <Show
            when={session()?.isPlaying}
            fallback={
              <Play
                size={14}
                class="text-ctp-mauve accent-icons:text-accent group-hover:text-accent"
              />
            }
          >
            <Pause
              size={14}
              class="text-ctp-mauve accent-icons:text-accent group-hover:text-accent"
            />
          </Show>
          <Show when={isVisible('media.title')}>
            <span class="max-w-32 truncate xl:max-w-48 2xl:max-w-64">{session()?.title}</span>
          </Show>
          <Show when={isVisible('media.time') && session()?.endTime}>
            {(endTime) => (
              <span class="hidden text-ctp-subtext0 tabular-nums xl:inline">
                {formatTime(position())} / {formatTime(endTime())}
              </span>
            )}
          </Show>
        </button>
        <Show when={isVisible('media.skip')}>
          <button
            type="button"
            class="cursor-pointer text-ctp-mauve accent-icons:text-accent hover:text-accent"
            title="Next"
            onClick={() => props.media.next()}
          >
            <SkipForward size={14} />
          </button>
        </Show>
        <Show when={isVisible('media.progress')}>
          <span class="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-ctp-surface1">
            <span
              class="block h-full rounded-full bg-ctp-mauve accent-icons:bg-accent"
              style={{ width: `${progress()}%` }}
            />
          </span>
        </Show>
      </div>
    </Show>
  );
}
