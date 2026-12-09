// coding-standard: maintained
"use client";

import { useRotation } from "@/hooks/use-rotation";

const FACT_SECONDS = 3;

/** Figures of the supplier at the bottom of a result card, one at a time, each rolling up after the other. */
export default function FactTicker({ facts }: { facts: string[] }) {
  const [index] = useRotation(facts.length, FACT_SECONDS);

  return (
    <div className="h-7.5 overflow-hidden px-2 text-sm leading-5">
      <ul
        className="transition-transform duration-slow ease-standard"
        // One line of 1.875rem per figure.
        style={{ transform: `translateY(-${index * 1.875}rem)` }}
      >
        {facts.map((fact, factIndex) => (
          <li key={fact} aria-hidden={factIndex !== index} className="flex h-7.5 items-center gap-2">
            <span aria-hidden="true" className="size-1 shrink-0 rounded-full bg-foreground" />
            {/* In its own box: a flex row does not end its text with an ellipsis. */}
            <span className="truncate">{fact}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
