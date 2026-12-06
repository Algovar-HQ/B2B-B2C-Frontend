// coding-standard: maintained
"use client";

import { X } from "lucide-react";
import { Dialog as RadixDialog } from "radix-ui";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { Paragraph, Title, type ParagraphProps, type TitleProps } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

export const Dialog = RadixDialog.Root;
export const DialogTrigger = RadixDialog.Trigger;
export const DialogPortal = RadixDialog.Portal;
export const DialogClose = RadixDialog.Close;

export function DialogOverlay({
  className,
  ...props
}: ComponentProps<typeof RadixDialog.Overlay>) {
  return (
    <RadixDialog.Overlay
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 z-overlay bg-backdrop transition-opacity duration-fast data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
        className,
      )}
      {...props}
    />
  );
}

export function DialogContent({
  className,
  closeClassName,
  children,
  ...props
}: ComponentProps<typeof RadixDialog.Content> & { closeClassName?: string }) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <RadixDialog.Content
        data-slot="dialog-content"
        className={cn(
          "fixed left-1/2 top-1/2 z-modal max-h-[90dvh] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-surface border border-border bg-surface p-4 text-foreground shadow-overlay focus-visible:outline-none sm:p-6 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
          className,
        )}
        {...props}
      >
        {children}
        <RadixDialog.Close asChild>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Close dialog"
            className={cn("absolute right-3 top-3", closeClassName)}
          >
            <X className="size-4" aria-hidden="true" />
          </Button>
        </RadixDialog.Close>
      </RadixDialog.Content>
    </DialogPortal>
  );
}

export function DialogHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-1.5 pr-8", className)}
      {...props}
    />
  );
}

export function DialogTitle(props: Omit<TitleProps, "level">) {
  return (
    <RadixDialog.Title asChild>
      <Title level={3} as="h2" data-slot="dialog-title" {...props} />
    </RadixDialog.Title>
  );
}

export function DialogDescription(props: ParagraphProps) {
  return (
    <RadixDialog.Description asChild>
      <Paragraph tone="muted" data-slot="dialog-description" {...props} />
    </RadixDialog.Description>
  );
}

export function DialogFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn("mt-5 flex flex-wrap justify-end gap-2.5", className)}
      {...props}
    />
  );
}
