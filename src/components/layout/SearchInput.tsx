// coding-standard: maintained
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useId, useState, type KeyboardEvent } from "react";
import { Input, Label, Text } from "@/components/ui";
import { useSearchSuggestions } from "@/hooks/use-search-suggestions";
import { cn, sanitize } from "@/lib/utils";

/** Puts the words of the current URL into the field, and empties it on other pages. */
function QuerySync({ onChange }: { onChange: (query: string) => void }) {
  const query = useSearchParams().get("q") ?? "";
  useEffect(() => onChange(query), [query, onChange]);
  return null;
}

type SearchInputProps = { placeholder: string; className?: string };

/** Search field with suggestions. The list is placed below the nearest `relative` parent. */
export default function SearchInput({ placeholder, className }: SearchInputProps) {
  const router = useRouter();
  const id = useId();
  const listId = `${id}-list`;
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const { data } = useSearchSuggestions(text);
  const suggestions = sanitize(data, "array");
  const expanded = open && suggestions.length > 0;

  function close() {
    setOpen(false);
    setActiveIndex(-1);
  }

  function choose(href: string) {
    close();
    setText("");
    router.push(href);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      const active = expanded ? suggestions[activeIndex] : undefined;
      if (!active) return close();
      event.preventDefault();
      choose(active.href);
    } else if (event.key === "Escape" && expanded) {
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

  return (
    <>
      {/* The URL is unknown while the page is prerendered. */}
      <Suspense>
        <QuerySync onChange={setText} />
      </Suspense>
      <Label htmlFor={id} className="sr-only">
        Search products
      </Label>
      <Input
        id={id}
        name="q"
        type="search"
        role="combobox"
        autoComplete="off"
        placeholder={placeholder}
        value={text}
        aria-expanded={expanded}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={expanded && activeIndex >= 0 ? `${id}-${activeIndex}` : undefined}
        onChange={(event) => {
          setText(event.target.value);
          setActiveIndex(-1);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={close}
        onKeyDown={handleKeyDown}
        className={cn("min-w-0 border-0 bg-transparent px-1 text-base focus-visible:outline-none", className)}
      />
      <ul
        id={listId}
        role="listbox"
        aria-label="Search suggestions"
        hidden={!expanded}
        className="absolute inset-x-0 top-full z-dropdown mt-1 rounded-surface border border-border bg-surface p-1 shadow-overlay"
      >
        {suggestions.map((suggestion, index) => (
          <li
            key={suggestion.href}
            id={`${id}-${index}`}
            role="option"
            aria-selected={index === activeIndex}
            // Keeps the focus in the field, so the list is still open when the click arrives.
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => choose(suggestion.href)}
            className={cn(
              "flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-control px-3 text-sm text-foreground hover:bg-muted",
              index === activeIndex && "bg-muted",
            )}
          >
            <span className="truncate">{suggestion.label}</span>
            <Text size="xs" tone="muted">{suggestion.kind}</Text>
          </li>
        ))}
      </ul>
    </>
  );
}
