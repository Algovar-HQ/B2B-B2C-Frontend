// coding-standard: maintained
"use client";

import { Sparkles, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button, Title } from "@/components/ui";
import { siteData } from "@/lib/site";
import { cn } from "@/lib/utils";
import type { uploadSearchKinds } from "@/schemas/sourcing.schema";
import UploadDropzone from "./UploadDropzone";

type SearchUploadPanelProps = { kind: keyof typeof uploadSearchKinds; onClose: () => void };

/** Panel below the search box for the image search or the file search: drop, paste or upload a file. */
export default function SearchUploadPanel({ kind, onClose }: SearchUploadPanelProps) {
  const panel = useRef<HTMLDivElement>(null);

  // A click outside the panel closes it. The tool buttons toggle it themselves.
  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      const target = event.target as Element;
      if (!panel.current?.contains(target) && !target.closest("[data-search-tool]")) onClose();
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [onClose]);

  const title = kind === "image" ? siteData.search.image.title : siteData.search.document.title;

  return (
    <div
      ref={panel}
      role="dialog"
      aria-label={title}
      onKeyDown={(event) => event.key === "Escape" && onClose()}
      className="absolute inset-x-0 top-full z-dropdown mt-1 rounded-search bg-surface p-5 shadow-search-panel"
    >
      <div className={cn("flex items-center", kind === "image" ? "justify-center px-6" : "justify-between")}>
        {kind === "image" ? (
          <Title level={4} as="p" className="leading-5.5 font-bold">{title}</Title>
        ) : (
          <Title level={4} as="p" className="flex items-center gap-1 leading-5.5 font-bold">
            <Sparkles aria-hidden="true" className="size-5 text-primary" />
            <span className="text-primary-text">{title}</span>
          </Title>
        )}
        <Button variant="ghost" size="icon-sm" onClick={onClose} aria-label="Close" className="absolute top-5 right-5 size-5.5 min-h-0">
          <X aria-hidden="true" className="size-5.5" />
        </Button>
      </div>
      <UploadDropzone kind={kind} onSearch={onClose} />
    </div>
  );
}
