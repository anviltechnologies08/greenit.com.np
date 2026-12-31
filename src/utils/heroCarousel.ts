export type HeroMotionVariant =
  | 'zoom-in-right'
  | 'zoom-in-left'
  | 'zoom-in-up'
  | 'zoom-in-center';

export interface HeroSlide {
  id: string;
  src: string;
  objectPosition: string;
  motionVariant: HeroMotionVariant;
}

export interface HeroPlaylistState {
  queue: number[];
  cursor: number;
  activeIndex: number;
  previousIndex: number | null;
  transitionCount: number;
}

/**
 * Fisher-Yates shuffle over indices [0..count-1] that avoids starting
 * a fresh cycle on the same slide that just finished.
 */
export function createShuffledQueue(
  count: number,
  avoidFirstIndex?: number,
  rng: () => number = Math.random
): number[] {
  if (count <= 0) return [];
  const indices = Array.from({ length: count }, (_, idx) => idx);

  for (let i = indices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }

  if (
    count > 1 &&
    avoidFirstIndex !== undefined &&
    indices[0] === avoidFirstIndex
  ) {
    const swapIdx = 1 + Math.floor(rng() * (count - 1));
    [indices[0], indices[swapIdx]] = [indices[swapIdx], indices[0]];
  }

  return indices;
}

export function createInitialHeroPlaylist(
  count: number,
  rng: () => number = Math.random
): HeroPlaylistState {
  if (count <= 0) {
    return {
      queue: [],
      cursor: 0,
      activeIndex: 0,
      previousIndex: null,
      transitionCount: 0,
    };
  }

  const queue = createShuffledQueue(count, undefined, rng);
  return {
    queue,
    cursor: 0,
    activeIndex: queue[0],
    previousIndex: null,
    transitionCount: 0,
  };
}

export function advanceHeroPlaylist(
  state: HeroPlaylistState,
  count: number,
  rng: () => number = Math.random
): HeroPlaylistState {
  if (count <= 1) {
    return state;
  }

  const nextCursor = state.cursor + 1;
  if (nextCursor < state.queue.length) {
    return {
      queue: state.queue,
      cursor: nextCursor,
      activeIndex: state.queue[nextCursor],
      previousIndex: state.activeIndex,
      transitionCount: state.transitionCount + 1,
    };
  }

  const nextQueue = createShuffledQueue(count, state.activeIndex, rng);
  return {
    queue: nextQueue,
    cursor: 0,
    activeIndex: nextQueue[0],
    previousIndex: state.activeIndex,
    transitionCount: state.transitionCount + 1,
  };
}

export function getUpcomingSlideIndex(
  state: HeroPlaylistState,
  count: number
): number | null {
  if (count <= 1 || state.queue.length === 0) return null;
  const nextCursor = state.cursor + 1;
  if (nextCursor < state.queue.length) {
    return state.queue[nextCursor];
  }
  return (state.activeIndex + 1) % count;
}
