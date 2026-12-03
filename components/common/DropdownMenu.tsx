// coding-standard: maintained
"use client";

import { Check, ChevronDown } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  DropdownMenu as DropdownMenuRoot,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { OverlayTrigger } from "@/components/ui/overlay-trigger";
import { cn } from "@/lib/utils";

type MenuAction = {
  type?: "item";
  label: string;
  icon?: ReactNode;
  /** Goes to this page. Use `onSelect` for anything else. */
  href?: string;
  onSelect?: () => void;
  /** The current value, for a menu that picks one, such as sorting. */
  selected?: boolean;
  destructive?: boolean;
  disabled?: boolean;
};

export type MenuEntry =
  | MenuAction
  | { type: "label"; label: string }
  | { type: "separator" }
  | false
  | null
  | undefined;

type DropdownMenuProps = {
  triggerLabel: string;
  triggerIcon?: ReactNode;
  /** Falsy entries are skipped, so an entry can depend on a permission. */
  items: MenuEntry[];
  align?: "start" | "center" | "end";
};

function renderEntry(entry: MenuEntry, index: number) {
  if (!entry) return null;
  if (entry.type === "separator") return <DropdownMenuSeparator key={index} />;
  if (entry.type === "label") {
    return <DropdownMenuLabel key={index}>{entry.label}</DropdownMenuLabel>;
  }

  const content = (
    <>
      {entry.icon}
      {entry.label}
      {entry.selected && <Check aria-hidden="true" className="ml-auto size-4 text-primary" />}
    </>
  );
  return (
    <DropdownMenuItem
      key={index}
      asChild={Boolean(entry.href)}
      disabled={entry.disabled}
      onSelect={entry.onSelect}
      aria-current={entry.selected || undefined}
      className={cn(
        entry.selected && "font-semibold",
        entry.destructive && "text-accent-foreground",
      )}
    >
      {entry.href ? <Link href={entry.href}>{content}</Link> : content}
    </DropdownMenuItem>
  );
}

/** Menu of actions, links or choices, opened by a text or icon trigger. */
export default function DropdownMenu({
  triggerLabel,
  triggerIcon,
  items,
  align = "start",
}: DropdownMenuProps) {
  return (
    <DropdownMenuRoot>
      <DropdownMenuTrigger asChild>
        <OverlayTrigger icon={triggerIcon}>
          {triggerLabel}
          {!triggerIcon && <ChevronDown aria-hidden="true" className="size-4" />}
        </OverlayTrigger>
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align}>{items.map(renderEntry)}</DropdownMenuContent>
    </DropdownMenuRoot>
  );
}
