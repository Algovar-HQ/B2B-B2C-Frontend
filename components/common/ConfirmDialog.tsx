// coding-standard: maintained
"use client";

import { useState, useTransition, type ReactNode } from "react";
import { Alert, Button } from "@/components/ui";
import { OverlayTrigger } from "@/components/ui/overlay-trigger";
import Modal from "./Modal";

type ConfirmDialogProps = {
  triggerLabel: ReactNode;
  title: string;
  /** Says what happens after confirming. */
  description: string;
  /** Says what the button does: "Remove", not "OK". */
  confirmLabel: string;
  /** Often a Server Action, bound to its arguments. */
  onConfirm: () => Promise<void>;
};

/** Asks before an action that removes something. Stays open, and locked, while it runs. */
export default function ConfirmDialog({
  triggerLabel,
  title,
  description,
  confirmLabel,
  onConfirm,
}: ConfirmDialogProps) {
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const [pending, startTransition] = useTransition();

  function changeOpen(next: boolean) {
    if (pending) return;
    setFailed(false);
    setOpen(next);
  }

  function confirm() {
    setFailed(false);
    startTransition(async () => {
      try {
        await onConfirm();
        setOpen(false);
      } catch {
        setFailed(true);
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
      size="sm"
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
    >
      {failed && (
        <Alert tone="error" title="This did not work. Check your connection, then try again." />
      )}
    </Modal>
  );
}
