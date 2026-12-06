// coding-standard: maintained
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent } from "react";
import { Input, Label } from "@/components/ui";
import { useSearchSuggestions } from "@/hooks/use-search-suggestions";
import { clearRecentSearches, readRecentSearches, saveRecentSearch } from "@/lib/recentSearches";
import { siteData } from "@/lib/site";
import { cn, sanitize } from "@/lib/utils";
import SearchHints from "./SearchHints";
import SearchStartPanel from "./SearchStartPanel";

/** Puts the words of the current URL into the field, and empties it on other pages. */
function QuerySync({ onChange }: { onChange: (query: string) => void }) {
  const query = useSearchParams().get("q") ?? "";
  useEffect(() => onChange(query), [query, onChange]);
  return null;
}

/** The typed words in grey, the rest of the suggestion in bold. */
function Highlighted({ label, query }: { label: string; query: string }) {
  const start = label.toLowerCase().indexOf(query.trim().toLowerCase());
  if (!query.trim() || start < 0) return <strong>{label}</strong>;
  const end = start + query.trim().length;

  return (
    <>
      <strong>{label.slice(0, start)}</strong>
      <span className="text-subtle">{label.slice(start, end)}</span>
      <strong>{label.slice(end)}</strong>
    </>
  );
}

const HINT_SECONDS = 3;

/**
 * Search field with rolling example searches, recent and popular searches on focus, and suggestions while typing.
 * Its panels are placed below the nearest `relative` parent. An empty search looks for the example shown.
 */
export default function SearchInput({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const id = useId();
  const listId = `${id}-list`;
  const { hints } = siteData.search;
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [hintIndex, setHintIndex] = useState(0);
  const [recent, setRecent] = useState<string[]>([]);
  const submitted = useRef<HTMLInputElement>(null);
  const { data } = useSearchSuggestions(text);
  const typing = text.trim().length >= 2;
  const suggestions = typing ? sanitize(data, "array") : [];
  const expanded = open && suggestions.length > 0;

  useEffect(() => {
    if (focused || text) return;
    const timer = window.setInterval(() => setHintIndex((index) => (index + 1) % hints.length), HINT_SECONDS * 1000);
    return () => window.clearInterval(timer);
  }, [focused, text, hints.length]);

  // Every search from this form, by button or by Enter, is remembered.
  useEffect(() => {
    const form = submitted.current?.form;
    if (!form) return;
    const remember = () => saveRecentSearch(submitted.current?.value ?? "");
    form.addEventListener("submit", remember);
    return () => form.removeEventListener("submit", remember);
  }, []);

  function close() {
    setOpen(false);
    setActiveIndex(-1);
  }

  function choose(href: string, label: string) {
    saveRecentSearch(label);
    close();
    setText("");
    router.push(href);
  }

  function handleBlur(event: FocusEvent) {
    if (event.currentTarget.contains(event.relatedTarget)) return;
    setFocused(false);
    close();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      const active = expanded ? suggestions[activeIndex] : undefined;
      if (!active) return close();
      event.preventDefault();
      choose(active.href, active.label);
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      close();
    } else if (expanded && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      // -1 is the field itself, so the arrows move through the field and the list.
      const positions = suggestions.length + 1;
      setActiveIndex((index) => ((index + 1 + step + positions) % positions) - 1);
    }
  }

  const panelClassName = "absolute inset-x-0 top-full z-dropdown mt-1 rounded-search bg-surface shadow-search-panel";

  return (
    // `contents` keeps the field a direct child of the search box layout.
    <div
      className="contents"
      onBlur={handleBlur}
      // A link of a panel leads to another page: the panel closes.
      onClick={(event) => (event.target as Element).closest("a") && close()}
    >
      {/* The URL is unknown while the page is prerendered. */}
      <Suspense>
        <QuerySync onChange={setText} />
      </Suspense>
      <Label htmlFor={id} className="sr-only">
        Search products
      </Label>
      <Input
        id={id}
        type="search"
        role="combobox"
        autoComplete="off"
        // While the arrows move through the suggestions, the field shows the highlighted one.
        value={expanded && activeIndex >= 0 ? (suggestions[activeIndex]?.label ?? text) : text}
        aria-expanded={expanded}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={expanded && activeIndex >= 0 ? `${id}-${activeIndex}` : undefined}
        onChange={(event) => {
          setText(event.target.value);
          setActiveIndex(-1);
          setOpen(true);
        }}
        onFocus={() => {
          setFocused(true);
          setRecent(readRecentSearches());
          setOpen(true);
        }}
        onKeyDown={handleKeyDown}
        className={cn(
          "min-w-0 border-0 bg-transparent text-base leading-5.5 focus-visible:outline-none [&::-webkit-search-cancel-button]:appearance-none",
          compact ? "h-8 flex-1 pr-4 pl-5" : "block h-5.5 px-0",
        )}
      />
      <Input ref={submitted} type="hidden" name="q" readOnly value={text.trim() || hints[hintIndex]} />
      {!text && <SearchHints hints={hints} index={hintIndex} compact={compact} />}
      {expanded && (
        <ul id={listId} role="listbox" aria-label="Search suggestions" className={cn(panelClassName, "py-2.5")}>
          {suggestions.map((suggestion, index) => (
            <li
              key={suggestion.href}
              id={`${id}-${index}`}
              role="option"
              aria-selected={index === activeIndex}
              // Keeps the focus in the field, so the list is still open when the click arrives.
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(suggestion.href, suggestion.label)}
              className={cn(
                "cursor-pointer truncate px-7 py-1 text-suggest hover:bg-muted",
                index === activeIndex && "bg-muted",
              )}
            >
              <Highlighted label={suggestion.label} query={text} />
            </li>
          ))}
        </ul>
      )}
      {open && !typing && (
        <div className={cn(panelClassName, "py-6")}>
          <SearchStartPanel
            recent={recent}
            onClear={() => {
              clearRecentSearches();
              setRecent([]);
            }}
          />
        </div>
      )}
    </div>
  );
}
