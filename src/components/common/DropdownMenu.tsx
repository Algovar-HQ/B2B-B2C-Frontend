// coding-standard: maintained
"use client";

import { Check, ChevronDown } from "lucide-react";
import Link from "next/link";
import {
  DropdownMenu as DropdownMenuRoot,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { OverlayTrigger } from "@/components/ui/overlay-trigger";
import { cn } from "@/lib/utils";

type DropdownMenuProps = {
  triggerLabel: string;
  items: { label: string; href: string; selected: boolean }[];
  /** Another look for the trigger, such as a filter chip. */
  triggerClassName?: string;
};

/** Menu that picks one link out of a list, such as sorting. */
export default function DropdownMenu({ triggerLabel, items, triggerClassName }: DropdownMenuProps) {
  return (
    <DropdownMenuRoot>
      <DropdownMenuTrigger asChild>
        <OverlayTrigger className={triggerClassName}>
          {triggerLabel}
          <ChevronDown aria-hidden="true" className="size-4" />
        </OverlayTrigger>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        {items.map(({ label, href, selected }) => (
          <DropdownMenuItem
            key={href}
            asChild
            aria-current={selected || undefined}
            className={cn(selected && "font-semibold")}
          >
            <Link href={href}>
              {label}
              {selected && <Check aria-hidden="true" className="ml-auto size-4 text-primary" />}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenuRoot>
  );
}
