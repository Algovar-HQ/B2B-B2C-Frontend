// coding-standard: maintained
"use client";

import { useState, useTransition, type ReactNode } from "react";
import { Button } from "@/components/ui";
import { OverlayTrigger } from "@/components/ui/overlay-trigger";
import Modal from "./Modal";

type ConfirmDialogProps = {
  triggerLabel: ReactNode;
  title: string;
  /** Says what happens after confirming. */
  description: string;
  /** Says what the button does: "Remove", not "OK". */
  confirmLabel: string;
  /** The `mutateAsync` of a hook. `QueryProvider` shows its answer. */
  onConfirm: () => Promise<unknown>;
};

/** Asks before an action that removes something. Locked while it runs, open if it fails. */
export default function ConfirmDialog({
  triggerLabel,
  title,
  description,
  confirmLabel,
  onConfirm,
}: ConfirmDialogProps) {
  const [open, setOpen] = useState(false);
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

  return (
    <Modal
      triggerLabel={triggerLabel}
      open={open}
      onOpenChange={changeOpen}
      title={title}
      description={description}
      footer={
        <>
          <OverlayTrigger disabled={pending} onClick={() => changeOpen(false)}>
            Cancel
          </OverlayTrigger>
          <Button disabled={pending} onClick={confirm}>
            {confirmLabel}
          </Button>
        </>
      }
    />
  );
}
