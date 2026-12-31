import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceHeroPlaylist,
  createInitialHeroPlaylist,
  createShuffledQueue,
  getUpcomingSlideIndex,
} from './heroCarousel';

function createSeededRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (1664525 * s + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}

test('createShuffledQueue contains every slide index exactly once', () => {
  const rng = createSeededRng(42);
  const queue = createShuffledQueue(5, undefined, rng);
  assert.equal(queue.length, 5);
  assert.deepEqual([...queue].sort((a, b) => a - b), [0, 1, 2, 3, 4]);
});

test('createShuffledQueue never starts with avoidFirstIndex when count > 1', () => {
  for (let avoid = 0; avoid < 5; avoid += 1) {
    for (let seed = 1; seed <= 25; seed += 1) {
      const queue = createShuffledQueue(5, avoid, createSeededRng(seed));
      assert.notEqual(queue[0], avoid);
    }
  }
});

test('advanceHeroPlaylist visits every slide before repeating and avoids back-to-back duplicates across cycles', () => {
  const rng = createSeededRng(1337);
  let state = createInitialHeroPlaylist(5, rng);

  const firstCycle: number[] = [state.activeIndex];
  for (let i = 0; i < 4; i += 1) {
    const prev = state.activeIndex;
    state = advanceHeroPlaylist(state, 5, rng);
    assert.equal(state.previousIndex, prev);
    assert.notEqual(state.activeIndex, prev);
    firstCycle.push(state.activeIndex);
  }

  assert.deepEqual([...firstCycle].sort((a, b) => a - b), [0, 1, 2, 3, 4]);

  // Crossing into a fresh randomized cycle never repeats the immediately preceding slide
  const lastOfFirstCycle = state.activeIndex;
  state = advanceHeroPlaylist(state, 5, rng);
  assert.notEqual(state.activeIndex, lastOfFirstCycle);
  assert.equal(state.previousIndex, lastOfFirstCycle);
  assert.equal(state.cursor, 0);
  assert.equal(state.transitionCount, 5);
});

test('getUpcomingSlideIndex returns next queued slide for smooth preloading', () => {
  const rng = createSeededRng(99);
  const state = createInitialHeroPlaylist(5, rng);
  assert.equal(getUpcomingSlideIndex(state, 5), state.queue[1]);
});
