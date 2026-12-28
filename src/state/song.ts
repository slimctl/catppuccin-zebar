import { createEffect, createSignal } from 'solid-js';
import type { Output } from '../zebar/providers';

// Players briefly report no song while changing tracks.
const HIDE_DELAY_MS = 10_000;

type Session = NonNullable<Output['media']>['currentSession'];
type Song = Pick<NonNullable<Session>, 'position' | 'startTime' | 'endTime' | 'isPlaying'> & {
  title: string;
};

/** The song to display, derived from the player's session. Takes a function, to stay reactive. */
export function createSong(currentSession: () => Session) {
  // A copy of the current song that outlives short gaps, so the pill does not flicker.
  const [session, setSession] = createSignal<Song | null>(null);
  // True while the song shown is a remembered one and the player reports none.
  const [waiting, setWaiting] = createSignal(false);

  createEffect(
    () => {
      const current = currentSession();
      if (!current?.title) return null;
      const { title, position, startTime, endTime, isPlaying } = current;
      return { title, position, startTime, endTime, isPlaying };
    },
    (current) => {
      if (current) {
        setSession(current);
        setWaiting(false);
        return;
      }
      setWaiting(true);
      const timer = setTimeout(() => setSession(null), HIDE_DELAY_MS);
      return () => clearTimeout(timer);
    },
  );

  // Zebar reports the position only every few seconds, so count the seconds in between.
  const [position, setPosition] = createSignal(0);

  createEffect(
    () => ({
      title: session()?.title,
      reported: session()?.position ?? 0,
      isPlaying: session()?.isPlaying,
      end: session()?.endTime ?? 0,
    }),
    ({ reported, isPlaying, end }) => {
      setPosition(reported);
      if (!isPlaying) return;

      const since = Date.now();
      const timer = setInterval(() => {
        if (waiting()) return;
        const elapsed = Math.floor((Date.now() - since) / 1000);
        setPosition(Math.min(reported + elapsed, end));
      }, 1000);
      // Runs before the effect runs again, and when the component is removed.
      return () => clearInterval(timer);
    },
  );

  // A function, so that it is re-read on every update.
  const progress = () => {
    const song = session();
    if (!song || song.endTime <= song.startTime) return 0;
    const ratio = (position() - song.startTime) / (song.endTime - song.startTime);
    return Math.min(Math.max(ratio, 0), 1) * 100;
  };

  return { session, waiting, position, progress };
}
