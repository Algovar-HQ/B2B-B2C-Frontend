// coding-standard: maintained
"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useId, useState, type KeyboardEvent, type ReactNode, type Ref } from "react";
import { Input } from "@/components/ui";
import { cn, sanitize } from "@/lib/utils";

export type SelectOption = { value: string; label: string };
type SelectGroup = { label?: string; options: SelectOption[] };

export type SelectProps = {
  id?: string;
  ref?: Ref<HTMLInputElement>;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  /** One list, or `groups`: lists under small headings such as "Suggested". */
  options?: SelectOption[];
  groups?: SelectGroup[];
  /** Shown in the box while nothing is chosen. */
  placeholder?: string;
  /** Picture before a label, such as a flag. */
  icon?: (value: string) => ReactNode;
  /** The chosen option stays plain in the list, as in the delivery panel, instead of orange. */
  plainSelected?: boolean;
  noMatch?: string;
  /** The box, such as its height or a pill shape. */
  className?: string;
  /** The rows of the list. */
  optionClassName?: string;
  "aria-label"?: string;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
  "aria-required"?: boolean;
};

/**
 * A choice from a list, laid out as on alibaba.com: the box with a line before its chevron, and a list below it that
 * typing filters. The arrows, Enter and Escape work as in a native select.
 */
export default function Select({
  value,
  onChange,
  onBlur,
  options,
  groups,
  placeholder,
  icon,
  plainSelected = false,
  noMatch = "No options",
  className,
  optionClassName,
  ...control
}: SelectProps) {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);

  const allGroups = groups ?? [{ options: sanitize(options, "array") }];
  const allOptions = allGroups.flatMap((group) => sanitize(group?.options, "array"));
  const selected = allOptions.find((option) => option?.value === value);
  const search = query.trim().toLowerCase();
  const filteredGroups = allGroups
    .map((group) => ({
      label: group?.label,
      items: sanitize(group?.options, "array").filter((option) =>
        option?.label?.toLowerCase()?.includes(search),
      ),
    }))
    .filter((group) => group.items.length > 0);
  // `start` is the number of the group's first option in `items`.
  const shown = filteredGroups.map((group, groupIndex) => ({
    ...group,
    start: filteredGroups
      .slice(0, groupIndex)
      .reduce((sum, prior) => sum + prior.items.length, 0),
  }));
  const items = shown.flatMap((group) => group.items);
  const optionId = (index: number) => `${listId}-${index}`;

  // Keeps the option the arrows reached in view, scrolling the list only, never the page.
  useEffect(() => {
    const list = document.getElementById(listId);
    const option = document.getElementById(optionId(activeIndex));
    if (!open || !list || !option) return;
    if (option.offsetTop < list.scrollTop) list.scrollTop = option.offsetTop;
    else if (option.offsetTop + option.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = option.offsetTop + option.offsetHeight - list.clientHeight;
    }
  });

  function openList() {
    setOpen(true);
    // The list opens at the chosen option, except where it stays plain.
    setActiveIndex(plainSelected ? -1 : items.findIndex((option) => option?.value === value));
  }

  function close() {
    setOpen(false);
    setQuery("");
  }

  function choose(option: string) {
    onChange(option);
    close();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        openList();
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
      const option = items[activeIndex]?.value;
      if (option !== undefined) choose(option);
    } else if (event.key === "Escape" && open) {
      close();
    }
  }

  return (
    <div
      className="relative"
      onBlur={(event) => {
        if (event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) return;
        close();
        onBlur?.();
      }}
    >
      <div
        // A press beside the text keeps the focus in the field, so an open list does not close first.
        onMouseDown={(event) => event.target instanceof HTMLInputElement || event.preventDefault()}
        onClick={(event) => {
          event.currentTarget.querySelector("input")?.focus();
          if (open) close();
          else openList();
        }}
        className={cn(
          "flex h-11 cursor-pointer items-center rounded-control border border-input bg-surface text-sm text-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-1 has-focus-visible:outline-ring has-aria-invalid:border-destructive",
          className,
        )}
      >
        {selected && icon && <span className="flex shrink-0 cursor-pointer pl-3.5">{icon(selected.value)}</span>}
        {/* The chosen label sets the width; the field lies over it and hides it while the user types. */}
        <span className={cn("grid min-w-0 flex-1", selected && icon ? "px-2.5" : "px-3")}>
          <span
            aria-hidden="true"
            className={cn(
              "col-start-1 row-start-1 truncate",
              query && "invisible",
              !value && "text-muted-foreground",
            )}
          >
            {selected?.label ?? placeholder}
          </span>
          <Input
            {...control}
            size={1}
            role="combobox"
            autoComplete="off"
            // Screen readers read the choice here; the label below shows it.
            placeholder={selected?.label ?? placeholder}
            aria-expanded={open}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={open && items[activeIndex] ? optionId(activeIndex) : undefined}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setOpen(true);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
            className="col-start-1 row-start-1 h-auto min-w-0 cursor-[inherit] rounded-none border-0 bg-transparent p-0 placeholder:text-transparent focus-visible:outline-none"
          />
        </span>
        <span aria-hidden="true" className="h-5.25 w-px shrink-0 bg-border-strong" />
        <span aria-hidden="true" className="flex size-9 shrink-0 cursor-pointer items-center justify-center text-muted-foreground">
          <ChevronDown className="size-5" />
        </span>
      </div>
      {open && (
        <div
          id={listId}
          role="listbox"
          // Keeps the focus in the field when clicking options, group headings, or the scrollbar.
          onMouseDown={(event) => event.preventDefault()}
          className="absolute inset-x-0 top-full z-dropdown mt-2 max-h-75 min-w-max overflow-y-auto rounded-control bg-surface py-1 shadow-select-menu"
        >
          {shown.map((group) => (
            <div key={group.start} role="group" aria-label={group.label} className={cn(group.label && "py-2")}>
              {group.label && (
                <div aria-hidden="true" className="px-3 text-fine leading-4.5 font-medium text-subtle uppercase">
                  {group.label}
                </div>
              )}
              {group.items.map((option, itemIndex) => {
                const index = group.start + itemIndex;
                const chosen = option?.value === value;
                return (
                  <div
                    key={option?.value}
                    id={optionId(index)}
                    role="option"
                    aria-selected={chosen}
                    onPointerMove={() => setActiveIndex(index)}
                    onClick={() => choose(option?.value)}
                    className={cn(
                      "flex h-8.5 cursor-pointer items-center gap-2 px-3 text-sm text-foreground",
                      index === activeIndex && "bg-muted",
                      chosen && !plainSelected && "bg-primary text-primary-foreground",
                      optionClassName,
                    )}
                  >
                    {icon?.(option?.value)}
                    {option?.label}
                  </div>
                );
              })}
            </div>
          ))}
          {items.length === 0 && (
            <div className="px-3 py-2 text-center text-sm leading-4.5 text-subtle">{noMatch}</div>
          )}
        </div>
      )}
    </div>
  );
}
