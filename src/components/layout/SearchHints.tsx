// coding-standard: maintained
import { cn } from "@/lib/utils";

type SearchHintsProps = { hints: string[]; index: number; compact: boolean };

/** Example searches that roll upwards in the empty search field, in place of a fixed placeholder. */
export default function SearchHints({ hints, index, compact }: SearchHintsProps) {
  const lineClassName = compact ? "h-8 text-base" : "h-7 text-lg";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute overflow-hidden text-subtle",
        // The header box opens to the layout of the large one while it has the focus. The large one follows the padding of its box.
        compact ? "top-1 left-5 group-focus-within/search:top-2.75 group-focus-within/search:left-4" : "top-3 left-5 sm:top-4 sm:left-7",
        lineClassName,
      )}
    >
      <div
        className="flex flex-col transition-transform duration-slow ease-standard"
        // One line per hint: 2rem in the header bar, 1.75rem in the large search.
        style={{ transform: `translateY(-${index * (compact ? 2 : 1.75)}rem)` }}
      >
        {hints.map((hint) => (
          <span key={hint} className={cn("flex items-center whitespace-nowrap", lineClassName)}>
            {hint}
          </span>
        ))}
      </div>
    </div>
  );
}
