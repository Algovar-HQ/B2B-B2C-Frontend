// coding-standard: maintained
"use client";

import { FileImage, FileSpreadsheet, FileText, Upload } from "lucide-react";
import { useEffect, useRef, useState, type DragEvent } from "react";
import { Button, Input, Paragraph, Title } from "@/components/ui";
import { useImageSearch, useUploadSearch } from "@/hooks/use-sourcing";
import { siteData } from "@/lib/site";
import { cn } from "@/lib/utils";
import { uploadSearchKinds } from "@/schemas/sourcing.schema";

type UploadDropzoneProps = {
  kind: keyof typeof uploadSearchKinds;
  /** Called once a picture opens its results. */
  onSearch?: () => void;
};

function Key({ children }: { children: string }) {
  return <kbd className="rounded-xs border border-subtle bg-surface px-0.5 font-sans">{children}</kbd>;
}

/**
 * Dashed area of the image search and the file search: drop, paste or upload a file. The file is checked here.
 * A picture opens its results; the file search is not available yet, which the notification says.
 */
export default function UploadDropzone({ kind, onSearch }: UploadDropzoneProps) {
  const { file: fileRule, accept } = uploadSearchKinds[kind];
  const uploadSearch = useUploadSearch();
  const searchImage = useImageSearch();
  const picker = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  function search(files: FileList | null | undefined) {
    const file = files?.[0];
    if (!file) return;
    const result = fileRule.safeParse(file);
    if (!result.success) return setError(result.error.issues[0]?.message ?? "");
    setError("");
    if (kind === "document") return uploadSearch.mutate({ file });
    searchImage(file);
    onSearch?.();
  }

  // A copied file can be pasted while the area is shown.
  useEffect(() => {
    const paste = (event: ClipboardEvent) => search(event.clipboardData?.files);
    window.addEventListener("paste", paste);
    return () => window.removeEventListener("paste", paste);
  });

  function drop(event: DragEvent) {
    event.preventDefault();
    setDragging(false);
    search(event.dataTransfer.files);
  }

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={drop}
      className={cn(
        "mt-3 flex min-h-45 flex-col items-center justify-center gap-1 rounded-control border-2 border-dashed border-border px-4 pt-4 pb-5 sm:px-10 text-center text-sm leading-4.5",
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
        {siteData.search.upload}
      </Button>
      {error && (
        <Paragraph size="xs" tone="accent" role="alert">
          {error}
        </Paragraph>
      )}
    </div>
  );
}
