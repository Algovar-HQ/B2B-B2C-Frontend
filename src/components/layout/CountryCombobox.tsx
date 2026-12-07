// coding-standard: maintained
"use client";

import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useEffect, useId, useState, type KeyboardEvent } from "react";
import type { CustomFieldProps } from "@/components/common/form/types";
import { Input } from "@/components/ui";
import { cn, sanitize } from "@/lib/utils";

export type CountryOption = { value: string; label: string };

type CountryComboboxProps = CustomFieldProps & {
  /** Listed first, in this order. */
  suggested?: CountryOption[];
  /** Listed below the suggested ones, in this order. */
  others?: CountryOption[];
  text?: { placeholder?: string; suggestedLabel?: string; allLabel?: string; noMatch?: string };
};

/** Flag from `public/flags`, loaded only while the list shows it. */
function Flag({ code }: { code?: string }) {
  if (!code) return null;
  return <Image src={`/flags/${code}.svg`} alt="" width={23} height={16} unoptimized className="h-4 w-5.75 shrink-0" />;
}

/** Country field that filters while typing: the chosen flag, then suggested and all countries in a list below. */
export default function CountryCombobox({
  value,
  onChange,
  onBlur,
  suggested,
  others,
  text,
  ...control
}: CountryComboboxProps) {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);

  const search = query.trim().toLowerCase();
  const matching = (countries?: CountryOption[]) =>
    sanitize(countries, "array").filter((country) => country?.label?.toLowerCase()?.includes(search));
  const suggestedMatches = matching(suggested);
  const otherMatches = matching(others);
  // `start` is the number of the group's first option in `items`.
  const groups = [
    { label: text?.suggestedLabel, items: suggestedMatches, start: 0 },
    { label: text?.allLabel, items: otherMatches, start: suggestedMatches.length },
  ].filter((group) => group.items.length > 0);
  const items = [...suggestedMatches, ...otherMatches];
  const selected = [...sanitize(suggested, "array"), ...sanitize(others, "array")].find(
    (country) => country?.value === value,
  );
  const optionId = (index: number) => `${listId}-${index}`;

  // Keeps the option the arrows reached in view.
  useEffect(() => {
    if (open) document.getElementById(optionId(activeIndex))?.scrollIntoView({ block: "nearest" });
  });

  function close() {
    setOpen(false);
    setQuery("");
  }

  function choose(country: string) {
    onChange(country);
    close();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        setActiveIndex(0);
        return;
      }
      if (items.length === 0) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      // -1 is no option yet: up starts at the end.
      setActiveIndex((index) =>
        index < 0 && step < 0 ? items.length - 1 : (index + step + items.length) % items.length,
      );
    } else if (event.key === "Enter" && open) {
      // Picks the option instead of submitting the form.
      event.preventDefault();
      const country = items[activeIndex]?.value;
      if (country) choose(country);
    } else if (event.key === "Escape" && open) {
      close();
    }
  }

  return (
    <div className="relative">
      <div
        // A press beside the text keeps the focus in the field, so an open list does not close first.
        onMouseDown={(event) => event.target instanceof HTMLInputElement || event.preventDefault()}
        onClick={(event) => {
          event.currentTarget.querySelector("input")?.focus();
          setOpen((wasOpen) => !wasOpen);
          setActiveIndex(-1);
        }}
        className="flex h-9.5 cursor-text items-center rounded-control border border-delivery-select bg-surface ring-1 ring-delivery-select has-aria-invalid:border-destructive has-aria-invalid:ring-destructive"
      >
        {selected && <span className="flex shrink-0 pl-3.5"><Flag code={selected.value} /></span>}
        <Input
          {...control}
          role="combobox"
          autoComplete="off"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && items[activeIndex] ? optionId(activeIndex) : undefined}
          // The chosen country shows until the shopper types, as the field's placeholder.
          placeholder={selected?.label ?? text?.placeholder}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
            setActiveIndex(0);
          }}
          onKeyDown={handleKeyDown}
          onBlur={() => {
            close();
            onBlur();
          }}
          className={cn(
            "h-full min-w-0 flex-1 border-0 bg-transparent px-2.5 focus-visible:outline-none",
            selected && "placeholder:text-foreground",
          )}
        />
        <span aria-hidden="true" className="h-5.25 w-px shrink-0 bg-border-strong" />
        <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center text-muted-foreground">
          <ChevronDown className="size-5" />
        </span>
      </div>
      {open && (
        <div
          id={listId}
          role="listbox"
          className="absolute inset-x-0 top-full z-dropdown mt-2 max-h-75 overflow-y-auto rounded-control bg-surface py-1 shadow-select-menu"
        >
          {groups.map((group) => (
            <div key={group.start} role="group" aria-label={group.label} className="py-2">
              <div aria-hidden="true" className="px-3 text-fine leading-4.5 font-medium text-subtle uppercase">
                {group.label}
              </div>
              {group.items.map((country, itemIndex) => {
                const index = group.start + itemIndex;
                return (
                  <div
                    key={country?.value}
                    id={optionId(index)}
                    role="option"
                    aria-selected={country?.value === value}
                    // Keeps the focus in the field, so the list is still open when the click arrives.
                    onMouseDown={(event) => event.preventDefault()}
                    onPointerMove={() => setActiveIndex(index)}
                    onClick={() => choose(country?.value)}
                    className={cn(
                      "flex h-9 cursor-pointer items-center gap-2 px-3 text-sm text-foreground",
                      index === activeIndex && "bg-muted",
                    )}
                  >
                    <Flag code={country?.value} />
                    {country?.label}
                  </div>
                );
              })}
            </div>
          ))}
          {items.length === 0 && (
            <div className="px-3 py-2 text-center text-sm leading-4.5 text-subtle">{text?.noMatch}</div>
          )}
        </div>
      )}
    </div>
  );
}
