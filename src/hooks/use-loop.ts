// coding-standard: maintained
"use client";

import { useState, type TransitionEvent } from "react";

const range = (start: number, end: number) => Array.from({ length: end - start }, (_, offset) => start + offset);

/**
 * Track of `count` items, `visible` at a time, that moves on without an end. Copies of the last items sit before the
 * first ones and copies of the first after the last; a move that ends on a copy jumps to the original.
 * Give the track its transition only while `moving`, and `settle` as its `onTransitionEnd`.
 */
export function useLoop(count: number, visible: number) {
  const before = count > visible ? visible : 0;
  const [index, setIndex] = useState(before);
  const [moving, setMoving] = useState(false);

  const goTo = (target: number) => {
    if (moving || target === index) return;
    setMoving(true);
    setIndex(target);
  };

  const settle = (event: TransitionEvent) => {
    if (event.target !== event.currentTarget) return;
    if (index < before) setIndex(index + count);
    if (index >= count + before) setIndex(index - count);
    setMoving(false);
  };

  return {
    /** Item shown in each slot of the track. */
    slots: before ? [...range(count - before, count), ...range(0, count), ...range(0, visible * 2 - 1)] : range(0, count),
    /** Slot at the start of the window. */
    index,
    /** Item at the start of the window. */
    current: (index - before + count) % count,
    moving,
    move: (step: number) => goTo(index + step),
    show: (item: number) => goTo(item + before),
    settle,
  };
}
