// coding-standard: maintained
"use client";

import { useState, useTransition, type ReactNode } from "react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import Modal from "./Modal";

type ConfirmDialogProps = {
  triggerLabel?: ReactNode;
  /** Own element that opens it, such as an icon, instead of `triggerLabel`. */
  trigger?: ReactNode;
  title: string;
  /** Says what happens after confirming. */
  description: string;
  /** Says what the button does: "Remove", not "OK". */
  confirmLabel: string;
  cancelLabel?: string;
  /** Two round buttons of the same width, as in the cart of the reference site. */
  pill?: boolean;
  /** The `mutateAsync` of a hook. `QueryProvider` shows its answer. */
  onConfirm: () => Promise<unknown>;
  /** Opened by code, without a trigger, such as from a menu that closes first. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** Asks before an action that removes something. Locked while it runs, open if it fails. */
export default function ConfirmDialog({
  triggerLabel,
  trigger,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  pill = false,
  onConfirm,
  open: controlledOpen,
  onOpenChange,
}: ConfirmDialogProps) {
  const [ownOpen, setOwnOpen] = useState(false);
  const open = controlledOpen ?? ownOpen;
  const setOpen = onOpenChange ?? setOwnOpen;
  const [pending, startTransition] = useTransition();

  function changeOpen(next: boolean) {
    if (!pending) setOpen(next);
  }

  function confirm() {
    startTransition(async () => {
      try {
        await onConfirm();
        setOpen(false);
      } catch {
        // `QueryProvider` shows the error.
      }
    });
  }

  const buttons = (
    <>
      <Button
        variant="outline"
        disabled={pending}
        onClick={() => changeOpen(false)}
        className={cn(pill && "min-h-10 rounded-full border-foreground")}
      >
        {cancelLabel}
      </Button>
      <Button
        variant={pill ? "deep" : "destructive"}
        disabled={pending}
        onClick={confirm}
        className={cn(pill && "min-h-10")}
      >
        {confirmLabel}
      </Button>
    </>
  );

  return (
    <Modal
      triggerLabel={triggerLabel}
      trigger={trigger}
      open={open}
      onOpenChange={changeOpen}
      title={title}
      description={description}
      className={cn(pill && "max-w-125")}
      footer={pill ? <div className="grid w-full grid-cols-2 gap-1">{buttons}</div> : buttons}
    />
  );
}
