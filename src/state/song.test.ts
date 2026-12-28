import { createRoot, createSignal, flush } from 'solid-js';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createSong } from './song';

type Session = ReturnType<Parameters<typeof createSong>[0]>;

const track = (changes: Partial<NonNullable<Session>> = {}) =>
  ({
    title: 'First',
    position: 10,
    startTime: 0,
    endTime: 100,
    isPlaying: true,
    ...changes,
  }) as NonNullable<Session>;

let dispose: () => void;

/** Runs createSong against a player that the test controls. */
function play(initial: Session) {
  const [session, setSession] = createSignal({ current: initial });
  const song = createRoot((disposeRoot) => {
    dispose = disposeRoot;
    return createSong(() => session().current);
  });
  flush();

  return {
    ...song,
    report(current: Session) {
      setSession({ current });
      flush();
    },
  };
}

function wait(seconds: number) {
  vi.advanceTimersByTime(seconds * 1000);
  flush();
}

beforeEach(() => vi.useFakeTimers());

afterEach(() => {
  dispose();
  vi.useRealTimers();
});

describe('createSong time', () => {
  it('counts every second while playing', () => {
    const song = play(track());
    wait(3);

    expect(song.position()).toBe(13);
    expect(song.progress()).toBe(13);
  });

  it('does not count while paused', () => {
    const song = play(track({ isPlaying: false }));
    wait(3);

    expect(song.position()).toBe(10);
  });

  it('stops at the end of the song', () => {
    const song = play(track({ position: 98 }));
    wait(10);

    expect(song.position()).toBe(100);
  });

  it('starts again from a newly reported position', () => {
    const song = play(track());
    wait(3);
    song.report(track({ position: 50 }));
    wait(1);

    expect(song.position()).toBe(51);
  });
});

describe('createSong when the player reports no song', () => {
  it('keeps the last song, dimmed and frozen, for 10 seconds', () => {
    const song = play(track());
    song.report(null);
    wait(9);

    expect(song.session()?.title).toBe('First');
    expect(song.waiting()).toBe(true);
    expect(song.position()).toBe(10);

    wait(1);
    expect(song.session()).toBeNull();
  });

  it('keeps the pill when the next song arrives in time', () => {
    const song = play(track());
    song.report(null);
    wait(5);
    song.report(track({ title: 'Second', position: 0 }));
    wait(20);

    expect(song.session()?.title).toBe('Second');
    expect(song.waiting()).toBe(false);
  });

  it('treats a song without a title as no song', () => {
    const song = play(track());
    song.report(track({ title: null }));

    expect(song.session()?.title).toBe('First');
    expect(song.waiting()).toBe(true);
  });
});
