// coding-standard: maintained
"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealOnScrollProps = {
  /** List items, all rendered on the server. */
  children: ReactNode[];
  /** How many show at first, and how many more each time the end comes near. */
  batch: number;
  /** Classes of the list. */
  className?: string;
};

/** List that grows as the visitor scrolls towards its end, as the endless lists of the reference site. */
export default function RevealOnScroll({ children, batch, className }: RevealOnScrollProps) {
  const [shown, setShown] = useState(batch);
  const end = useRef<HTMLDivElement>(null);
  const more = shown < children.length;

  useEffect(() => {
    const sentinel = end.current;
    if (!sentinel || !more) return;
    const observer = new IntersectionObserver(([entry]) => entry?.isIntersecting && setShown((count) => count + batch), {
      rootMargin: "400px",
    });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [more, batch]);

  return (
    <>
      <ul className={className}>{children.slice(0, shown)}</ul>
      {more && <div ref={end} aria-hidden="true" className="h-px" />}
    </>
  );
}
