// coding-standard: maintained
"use client";

import { FileImage, FileSpreadsheet, FileText, Sparkles, Upload, X } from "lucide-react";
import { useEffect, useRef, useState, type DragEvent } from "react";
import { Button, Input, Paragraph, Title } from "@/components/ui";
import { useUploadSearch } from "@/hooks/queries/use-sourcing";
import { siteData } from "@/lib/site";
import { cn } from "@/lib/utils";
import { uploadSearchKinds } from "@/schemas/sourcing.schema";

type SearchUploadPanelProps = { kind: keyof typeof uploadSearchKinds; onClose: () => void };

function Key({ children }: { children: string }) {
  return <kbd className="rounded-xs border border-subtle bg-surface px-0.5 font-sans">{children}</kbd>;
}

/**
 * Panel below the search box for the image search or the file search: drop, paste or upload a file.
 * The file is checked here; the search itself is not available yet, which the notification says.
 */
export default function SearchUploadPanel({ kind, onClose }: SearchUploadPanelProps) {
  const { file: fileRule, accept } = uploadSearchKinds[kind];
  const uploadLabel = siteData.search.upload;
  const uploadSearch = useUploadSearch();
  const picker = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  function search(files: FileList | null | undefined) {
    const file = files?.[0];
    if (!file) return;
    const result = fileRule.safeParse(file);
    if (!result.success) return setError(result.error.issues[0]?.message ?? "");
    setError("");
    uploadSearch.mutate({ file });
  }

  // A copied file can be pasted while the panel is open.
  useEffect(() => {
    const paste = (event: ClipboardEvent) => search(event.clipboardData?.files);
    window.addEventListener("paste", paste);
    return () => window.removeEventListener("paste", paste);
  });

  // A click outside the panel closes it. The tool buttons toggle it themselves.
  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      const target = event.target as Element;
      if (!panel.current?.contains(target) && !target.closest("[data-search-tool]")) onClose();
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [onClose]);

  function drop(event: DragEvent) {
    event.preventDefault();
    setDragging(false);
    search(event.dataTransfer.files);
  }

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
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={drop}
        className={cn(
          "mt-3 flex min-h-45 flex-col items-center justify-center gap-1 rounded-control border-2 border-dashed border-border px-10 pt-4 pb-5 text-center text-sm leading-4.5",
          dragging && "bg-muted",
        )}
      >
        {kind === "image" ? (
          <>
            <Upload aria-hidden="true" className="size-9" />
            <Paragraph className="mt-1 leading-4.5">
              {siteData.search.image.paste} <Key>Ctrl</Key> <Key>V</Key>
            </Paragraph>
            <Paragraph className="leading-4.5">{siteData.search.image.drop}</Paragraph>
          </>
        ) : (
          <>
            <span className="flex gap-3 text-subtle">
              <FileImage aria-hidden="true" className="size-8" />
              <FileText aria-hidden="true" className="size-8" />
              <FileSpreadsheet aria-hidden="true" className="size-8" />
            </span>
            <Title level={4} as="p" className="mt-2 font-medium">
              {siteData.search.document.drop} <Key>Ctrl</Key> + V
            </Title>
            <Paragraph size="xs" tone="muted">{siteData.search.document.formats}</Paragraph>
          </>
        )}
        <Input
          ref={picker}
          type="file"
          accept={accept}
          tabIndex={-1}
          aria-hidden="true"
          className="sr-only"
          onChange={(event) => search(event.target.files)}
        />
        <Button
          variant={kind === "image" ? "cta" : "search"}
          size="md"
          isLoading={uploadSearch.isPending}
          onClick={() => picker.current?.click()}
          className="mt-2 min-h-10 px-6 text-base font-bold"
        >
          {uploadLabel}
        </Button>
        {error && (
          <Paragraph size="xs" tone="accent" role="alert">
            {error}
          </Paragraph>
        )}
      </div>
    </div>
  );
}
