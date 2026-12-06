// coding-standard: maintained
"use client";

import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button, Paragraph, Text } from "@/components/ui";
import { MAX_COMPARE, clearCompare, toggleCompare, useCompareStore } from "@/stores/compare.store";
import type { SearchText } from "@/types/searchText";

const aiModeHref = (prompt: string) => `/ai-mode?q=${encodeURIComponent(prompt)}`;

/**
 * Dark bar at the bottom of the window while products are chosen to compare. AI Compare (from two products) and
 * AI negotiate open AI Mode in a new tab with the request filled in.
 */
export default function CompareBar({ text }: { text: SearchText["compare"] }) {
  const items = useCompareStore((state) => state.items);
  const [hintClosed, setHintClosed] = useState(false);
  if (!items.length) return null;
  const titles = items.map(({ title }) => title).join("; ");

  return (
    <aside aria-label={text.compare} className="fixed inset-x-0 bottom-0 z-sticky bg-surface-inverse text-background">
      <div className="relative mx-auto max-w-page px-6 pt-5 pb-4 lg:px-10">
        {items.length === 1 && !hintClosed && (
          <Paragraph
            role="status"
            className="absolute bottom-full left-6 mb-3 flex items-center gap-4 rounded-lg bg-surface-inverse px-4 py-3 text-sm text-background after:absolute after:top-full after:left-16 after:border-x-8 after:border-t-8 after:border-x-transparent after:border-t-surface-inverse lg:left-10"
          >
            {text.hint}
            <Button variant="ghost" size="icon-sm" aria-label={text.close} onClick={() => setHintClosed(true)} className="size-6 min-h-0 text-background hover:bg-transparent">
              <X aria-hidden="true" className="size-5" />
            </Button>
          </Paragraph>
        )}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pr-8">
          <Text strong className="text-xl leading-6.5">
            {items.length}/{MAX_COMPARE} {text.selected}
          </Text>
          <Button variant="link" onClick={clearCompare} className="text-sm text-background underline">
            {text.clearAll}
          </Button>
          <Paragraph size="xs" className="ml-auto hidden text-background/70 md:block">{text.note}</Paragraph>
          {items.length > 1 ? (
            <Button asChild className="min-h-9 rounded-full bg-menu-deal-accent px-4 hover:bg-menu-deal-highlight">
              <Link href={aiModeHref(text.comparePrompt + titles)} target="_blank">
                {text.compare}
              </Link>
            </Button>
          ) : (
            <Button disabled className="min-h-9 rounded-full bg-menu-deal-accent px-4">
              {text.compare}
            </Button>
          )}
          <Button asChild variant="outline" className="min-h-9 rounded-full border-foreground px-4">
            <Link href={aiModeHref(text.negotiatePrompt + titles)} target="_blank">
              {text.negotiate}
            </Link>
          </Button>
        </div>
        <ul className="mt-4 flex gap-3 overflow-x-auto scrollbar-none">
          {items.map(({ slug, title, image, price }) => (
            <li key={slug} className="relative flex h-17 w-70 shrink-0 items-center gap-2 rounded-md bg-surface p-1 pr-7 text-foreground">
              <Image src={image} alt="" width={60} height={60} className="size-15 rounded-sm bg-media object-cover" />
              <span className="min-w-0 text-xs leading-4">
                <span className="block truncate">{title}</span>
                <strong className="mt-2 block">{price}</strong>
              </span>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={`${text.remove} ${title}`}
                onClick={() => toggleCompare({ slug, title, image, price })}
                className="absolute top-1 right-1 size-5 min-h-0"
              >
                <X aria-hidden="true" className="size-4" />
              </Button>
            </li>
          ))}
        </ul>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={text.close}
          onClick={clearCompare}
          className="absolute top-4 right-2 text-background hover:bg-transparent"
        >
          <X aria-hidden="true" className="size-5" />
        </Button>
      </div>
    </aside>
  );
}
