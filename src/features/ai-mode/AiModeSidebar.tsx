// coding-standard: maintained
"use client";

import { History, PanelLeftClose, PanelLeftOpen, Plus, Settings, Sparkles, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Tooltip } from "@/components/common";
import { Button, Paragraph } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { AiModeData } from "@/types/aiMode";

type AiModeSidebarProps = { text: AiModeData["sidebar"]; onAction: () => void };

const rowClassName = "h-9 min-h-0 w-full justify-start gap-2 rounded-xl px-3 text-sm leading-5 font-normal";

/** Icon button of the narrow sidebar, named on hover. */
function RailButton({ label, icon: Icon, onClick }: { label: string; icon: LucideIcon; onClick: () => void }) {
  return (
    <Tooltip content={label}>
      <Button variant="ghost" size="icon-sm" aria-label={label} onClick={onClick}>
        <Icon aria-hidden="true" className="size-5" />
      </Button>
    </Tooltip>
  );
}

/** Left column of AI Mode from `lg`: new chat, history and settings. It narrows to a row of icons. */
export default function AiModeSidebar({ text, onAction }: AiModeSidebarProps) {
  const [open, setOpen] = useState(true);

  if (!open) {
    return (
      <nav
        aria-label={text.title}
        className="hidden w-13 shrink-0 flex-col items-center gap-0.5 border-r border-sidebar-border bg-sidebar py-4 lg:flex"
      >
        <RailButton label={text.open} icon={PanelLeftOpen} onClick={() => setOpen(true)} />
        <RailButton label={text.newChat} icon={Plus} onClick={onAction} />
        <RailButton label={text.history} icon={History} onClick={() => setOpen(true)} />
        <div className="mt-auto">
          <RailButton label={text.settings} icon={Settings} onClick={onAction} />
        </div>
      </nav>
    );
  }

  return (
    <nav
      aria-label={text.title}
      className="hidden w-62 shrink-0 flex-col border-r border-sidebar-border bg-sidebar px-2 pt-6.5 pb-4 lg:flex"
    >
      <div className="flex h-6 items-center justify-between pl-3">
        <Link
          href="/ai-mode"
          className="flex items-center gap-1 text-base leading-5.5 font-semibold focus-visible:outline-2 focus-visible:outline-ring"
        >
          <Sparkles aria-hidden="true" className="size-6 fill-current text-cta" />
          {text.title}
        </Link>
        <RailButton label={text.close} icon={PanelLeftClose} onClick={() => setOpen(false)} />
      </div>
      <Button variant="ghost" onClick={onAction} className={cn(rowClassName, "mt-5.5")}>
        <Plus aria-hidden="true" className="size-5" />
        {text.newChat}
      </Button>
      <Paragraph tone="subtle" className="mt-5 px-3 leading-5">{text.history}</Paragraph>
      <Button variant="ghost" onClick={onAction} className={cn(rowClassName, "mt-auto")}>
        <Settings aria-hidden="true" className="size-5" />
        {text.settings}
      </Button>
    </nav>
  );
}
