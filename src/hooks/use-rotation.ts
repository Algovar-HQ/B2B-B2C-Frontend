// coding-standard: maintained
"use client";

import { useEffect, useState } from "react";

/** Index that moves on to the next of `count` every `seconds`, unless motion is reduced. It can also be set. */
export function useRotation(count: number, seconds: number) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (count < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % count), seconds * 1000);
    return () => window.clearInterval(timer);
  }, [count, seconds]);

  return [index, setIndex] as const;
}
