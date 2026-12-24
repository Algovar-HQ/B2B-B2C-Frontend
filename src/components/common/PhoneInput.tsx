// coding-standard: maintained
"use client";

import { ChevronDown, Search } from "lucide-react";
import { getCountryCallingCode, parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js";
import Image from "next/image";
import { useId, useRef, useState, type ComponentProps, type KeyboardEvent, type Ref } from "react";
import { Input } from "@/components/ui";
import { useGeoCountry } from "@/hooks/queries/use-geo-country";
import {
  DEFAULT_PHONE_COUNTRY,
  detectPhoneCountry,
  PHONE_COUNTRY_GROUPS,
  type PhoneCountry,
} from "@/lib/phoneCountries";
import { cn } from "@/lib/utils";

export type PhoneInputProps = Omit<ComponentProps<"input">, "value" | "onChange" | "onBlur" | "type" | "ref"> & {
  ref?: Ref<HTMLInputElement>;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  defaultCountry?: CountryCode;
};

function stripCallingCode(value: string, callingCode: string): string {
  if (!value) return "";
  const prefix = `+${callingCode}`;
  if (value.startsWith(prefix)) {
    return value.slice(prefix.length).replace(/^\s+/, "");
  }
  return value.replace(/^\+\d+\s*/, "");
}

/** International phone field with a searchable country-code & flag selector. */
export default function PhoneInput({
  ref,
  value,
  onChange,
  onBlur,
  defaultCountry = DEFAULT_PHONE_COUNTRY,
  className,
  placeholder,
  disabled,
  ...inputProps
}: PhoneInputProps) {
  const listId = useId();
  const searchRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const numberRef = useRef<HTMLInputElement>(null);

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<CountryCode | null>(null);
  const [activeIndex, setActiveIndex] = useState(-1);
  const { data: ipCountry } = useGeoCountry();

  const country = selectedCountry ?? detectPhoneCountry(value) ?? ipCountry ?? defaultCountry;
  const callingCode = getCountryCallingCode(country);
  const national = stripCallingCode(value, callingCode);

  const term = query.trim().toLowerCase().replace(/^\+/, "");
  const filteredGroups = PHONE_COUNTRY_GROUPS.map((group) => ({
    label: group.label,
    items: group.options.filter(
      (item) =>
        !term ||
        item.name.toLowerCase().includes(term) ||
        item.code.toLowerCase().includes(term) ||
        item.callingCode.includes(term),
    ),
  })).filter((group) => group.items.length > 0);

  const shownGroups = filteredGroups.map((group, groupIndex) => ({
    ...group,
    start: filteredGroups
      .slice(0, groupIndex)
      .reduce((sum, prior) => sum + prior.items.length, 0),
  }));
  const flatItems: PhoneCountry[] = shownGroups.flatMap((group) => group.items);
  const optionId = (index: number) => `${listId}-${index}`;

  function openDropdown() {
    if (disabled) return;
    setOpen(true);
    setActiveIndex(flatItems.findIndex((item) => item.code === country));
    requestAnimationFrame(() => searchRef.current?.focus());
  }

  function closeDropdown(returnFocus = false) {
    setOpen(false);
    setQuery("");
    if (returnFocus) triggerRef.current?.focus();
  }

  function handleCountrySelect(nextCode: CountryCode) {
    const nextCallingCode = getCountryCallingCode(nextCode);
    setSelectedCountry(nextCode);
    if (national.trim()) {
      onChange(`+${nextCallingCode} ${national.trim()}`);
    }
    closeDropdown();
    requestAnimationFrame(() => numberRef.current?.focus());
  }

  function handleNationalChange(raw: string) {
    if (raw.trim().startsWith("+")) {
      const parsed = parsePhoneNumberFromString(raw.trim());
      if (parsed?.country) {
        setSelectedCountry(parsed.country);
        onChange(
          parsed.nationalNumber
            ? `+${getCountryCallingCode(parsed.country)} ${parsed.nationalNumber}`
            : `+${getCountryCallingCode(parsed.country)}`,
        );
        return;
      }
      onChange(raw.trim());
      return;
    }

    if (!raw.trim()) {
      onChange("");
      return;
    }

    if (!selectedCountry) {
      setSelectedCountry(country);
    }

    onChange(`+${callingCode} ${raw.replace(/^\s+/, "")}`);
  }

  function handleSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (flatItems.length === 0) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActiveIndex((prev) =>
        prev < 0 && step < 0 ? flatItems.length - 1 : (prev + step + flatItems.length) % flatItems.length,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      const chosen = flatItems[activeIndex] ?? flatItems[0];
      if (chosen) handleCountrySelect(chosen.code);
    } else if (event.key === "Escape") {
      event.preventDefault();
      closeDropdown(true);
    }
  }

  function assignNumberRef(node: HTMLInputElement | null) {
    numberRef.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) ref.current = node;
  }

  return (
    <div
      className="relative"
      onBlur={(event) => {
        if (event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) return;
        closeDropdown();
        onBlur?.();
      }}
    >
      <div
        className={cn(
          "flex h-11 w-full items-center rounded-control border border-input bg-surface text-sm text-foreground transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-1 has-focus-visible:outline-ring has-aria-invalid:border-destructive",
          disabled && "cursor-not-allowed opacity-50",
          className,
        )}
      >
        <button
          ref={triggerRef}
          type="button"
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-label={`Country code +${callingCode} (${country})`}
          onClick={() => (open ? closeDropdown() : openDropdown())}
          className="flex h-full shrink-0 cursor-pointer items-center gap-1.5 rounded-l-control px-2.5 text-sm text-foreground hover:bg-muted focus-visible:outline-none disabled:cursor-not-allowed"
        >
          <Image
            src={`/flags/${country}.svg`}
            alt=""
            width={20}
            height={14}
            unoptimized
            className="h-3.5 w-5 shrink-0 rounded-xs object-cover"
          />
          <span className="font-mono text-sm tabular-nums">+{callingCode}</span>
          <ChevronDown
            aria-hidden="true"
            className={cn("size-4 text-muted-foreground transition-transform duration-fast", open && "rotate-180")}
          />
        </button>

        <span aria-hidden="true" className="h-5.25 w-px shrink-0 bg-border-strong" />

        <Input
          {...inputProps}
          ref={assignNumberRef}
          type="tel"
          disabled={disabled}
          autoComplete={inputProps.autoComplete === "tel" ? "tel-national" : (inputProps.autoComplete ?? "tel-national")}
          placeholder={placeholder ?? "Enter phone number"}
          value={national}
          onChange={(event) => handleNationalChange(event.target.value)}
          className="h-full min-w-0 flex-1 rounded-none rounded-r-control border-0 bg-transparent px-3 focus-visible:outline-none"
        />
      </div>

      {open && (
        <div
          id={listId}
          role="listbox"
          aria-label="Country calling codes"
          onMouseDown={(event) => event.preventDefault()}
          className="absolute top-full left-0 z-dropdown mt-1.5 flex w-76 max-w-full flex-col overflow-hidden rounded-control border border-border bg-surface shadow-select-menu"
        >
          <div className="flex items-center gap-2 border-b border-border px-3 py-2">
            <Search aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            <Input
              ref={searchRef}
              type="search"
              value={query}
              placeholder="Search country or +code"
              aria-label="Search country or dial code"
              aria-activedescendant={flatItems[activeIndex] ? optionId(activeIndex) : undefined}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={handleSearchKeyDown}
              className="h-8 min-h-0 border-0 bg-transparent px-0 text-sm focus-visible:outline-none"
            />
          </div>

          <div className="max-h-60 overflow-y-auto py-1">
            {shownGroups.map((group) => (
              <div key={group.label} role="group" aria-label={group.label} className="py-1">
                <div aria-hidden="true" className="px-3 py-1 text-fine leading-4.5 font-medium text-subtle uppercase">
                  {group.label}
                </div>
                {group.items.map((item, itemIndex) => {
                  const index = group.start + itemIndex;
                  const chosen = item.code === country;
                  return (
                    <button
                      key={`${group.label}-${item.code}`}
                      id={optionId(index)}
                      type="button"
                      role="option"
                      aria-selected={chosen}
                      onPointerMove={() => setActiveIndex(index)}
                      onClick={() => handleCountrySelect(item.code)}
                      className={cn(
                        "flex h-9 w-full cursor-pointer items-center gap-2.5 px-3 text-left text-sm text-foreground",
                        index === activeIndex && "bg-muted",
                        chosen && "bg-primary-subtle font-medium text-primary-text",
                      )}
                    >
                      <Image
                        src={`/flags/${item.code}.svg`}
                        alt=""
                        width={20}
                        height={14}
                        unoptimized
                        className="h-3.5 w-5 shrink-0 rounded-xs object-cover"
                      />
                      <span className="min-w-0 flex-1 truncate">{item.name}</span>
                      <span className="shrink-0 font-mono text-xs text-muted-foreground tabular-nums">
                        +{item.callingCode}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
            {flatItems.length === 0 && (
              <div className="px-3 py-4 text-center text-sm text-subtle">No matching country</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
