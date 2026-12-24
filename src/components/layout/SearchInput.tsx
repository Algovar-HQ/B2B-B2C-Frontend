// coding-standard: maintained
"use client";

import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useId, useRef, useState, type ChangeEvent, type FocusEvent, type KeyboardEvent } from "react";
import { Input, Label, Textarea } from "@/components/ui";
import { clearRecentSearches, readRecentSearches, saveRecentSearch } from "@/lib/recentSearches";
import { siteData } from "@/lib/site";
import { cn, sanitize } from "@/lib/utils";
import { useImageSearchStore } from "@/stores/imageSearch.store";
import SearchHints from "./SearchHints";
import SearchStartPanel from "./SearchStartPanel";

/** Puts the words of the current URL into the field, and empties it on other pages. */
function QuerySync({ onChange }: { onChange: (query: string) => void }) {
  const query = useSearchParams().get("q") ?? "";
  useEffect(() => onChange(query), [query, onChange]);
  return null;
}

/** A landing page searches its own tab of the results, and can start the rolling examples with its own line. */
function PageSearch({ onLead }: { onLead: (lead?: string) => void }) {
  const page: { tab: string; lead?: string } | undefined =
    sanitize(siteData?.search?.pages)[usePathname() as keyof typeof siteData.search.pages];
  useEffect(() => onLead(page?.lead), [page?.lead, onLead]);
  return page?.tab && <Input type="hidden" name="tab" value={page?.tab} />;
}

const HINT_SECONDS = 3;

const leaveField = () => (document.activeElement as HTMLElement | null)?.blur();
/** Longest request the large field takes. */
const MAX_LENGTH = 1000;

/**
 * Search field with rolling example searches, and recent and popular searches on focus.
 * Its panels are placed below the nearest `relative` parent. An empty search looks for the example shown.
 * Both are text areas that grow to five lines for a long request, the header one while its box is open; Enter still searches.
 */
export default function SearchInput({ compact = false }: { compact?: boolean }) {
  const id = useId();
  const [lead, setLead] = useState<string>();
  const examples = sanitize(siteData?.search?.hints, "array");
  const hints = lead ? [lead, ...examples] : examples;
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hintIndex, setHintIndex] = useState(0);
  const [recent, setRecent] = useState<string[]>([]);
  const submitted = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const image = useImageSearchStore((state) => state.image);
  const pathname = usePathname();
  // On the results of a picture the header box shows it, and words narrow those results, as on the reference site.
  const searchImage = compact && pathname === "/image-search" ? image : null;
  const typing = text.trim().length > 0;
  // The page's own line is no search: an empty search then looks for the next example.
  const hint = hints[hintIndex % hints.length];
  const example = hint === lead ? hints[1] : hint;

  useEffect(() => {
    if (focused || text) return;
    const timer = window.setInterval(() => setHintIndex((index) => (index + 1) % hints.length), HINT_SECONDS * 1000);
    return () => window.clearInterval(timer);
  }, [focused, text, hints.length]);

  // Every search from this form, by button or by Enter, is remembered, and the field lets go of the focus: the next page
  // shows the header box closed, as the reference site does after its page load.
  useEffect(() => {
    const form = submitted.current?.form;
    if (!form) return;
    const finish = (event: SubmitEvent) => {
      saveRecentSearch(submitted.current?.value ?? "");
      leaveField();
      if (!searchImage) return;
      // Stops next/form, which would open `/search`: the picture's results take the words, with their filters.
      event.preventDefault();
      event.stopPropagation();
      const params = new URLSearchParams(window.location.search);
      params.delete("page");
      params.set("q", submitted.current?.value ?? "");
      router.push(`/image-search?${params}`);
    };
    form.addEventListener("submit", finish);
    return () => form.removeEventListener("submit", finish);
  }, [searchImage, router]);

  function handleBlur(event: FocusEvent) {
    if (event.currentTarget.contains(event.relatedTarget)) return;
    setFocused(false);
    setOpen(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.nativeEvent.isComposing) {
      setOpen(false);
      // A text area adds a line on Enter instead of sending its form.
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
    }
  }

  const panelClassName = "absolute inset-x-0 top-full z-dropdown mt-1 rounded-search bg-surface shadow-search-panel";
  const field = {
    id,
    autoComplete: "off",
    enterKeyHint: "search",
    value: text,
    onChange: (event: ChangeEvent<HTMLTextAreaElement>) => {
      setText(event.target.value);
      setOpen(true);
    },
    onFocus: () => {
      setFocused(true);
      setRecent(readRecentSearches());
      setOpen(true);
    },
    onKeyDown: handleKeyDown,
  } as const;
  const fieldClassName = "min-w-0 border-0 bg-transparent text-base leading-5.5 focus-visible:outline-none";

  return (
    // `contents` keeps the field a direct child of the search box layout.
    <div
      className="contents"
      onBlur={handleBlur}
      // A link of a panel leads to another page: the panel closes.
      onClick={(event) => (event.target as Element).closest("a") && setOpen(false)}
    >
      {/* The URL is unknown while the page is prerendered. */}
      <Suspense>
        <QuerySync onChange={setText} />
        <PageSearch onLead={setLead} />
      </Suspense>
      <Label htmlFor={id} className="sr-only">
        Search products
      </Label>
      {searchImage && (
        <Image
          src={searchImage.url}
          alt={searchImage.name}
          width={22}
          height={22}
          unoptimized
          className="ml-4 size-5.5 shrink-0 rounded-xs object-cover group-focus-within/search:float-left group-focus-within/search:mr-2 group-focus-within/search:ml-0"
        />
      )}
      <Textarea
        {...field}
        rows={1}
        maxLength={MAX_LENGTH}
        placeholder={searchImage ? siteData.search.image.refine : undefined}
        className={cn(
          fieldClassName,
          "block resize-none rounded-none field-sizing-content scrollbar-slim",
          compact
            ? // One line in the header bar; its open box shows up to five lines, as the large search.
              "h-8 min-h-0 flex-1 overflow-hidden py-1.25 pr-4 pl-5 group-focus-within/search:h-auto group-focus-within/search:max-h-27.5 group-focus-within/search:min-h-5.5 group-focus-within/search:overflow-auto group-focus-within/search:p-0"
            : "max-h-35 min-h-7 p-0 text-lg leading-7 lg:max-h-39 lg:py-2",
          searchImage && "pl-2 placeholder:text-subtle",
        )}
      />
      <Input ref={submitted} type="hidden" name="q" readOnly value={text.trim() || (searchImage ? "" : example)} />
      {!text && !searchImage && <SearchHints hints={hints} index={hintIndex % hints.length} compact={compact} />}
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
