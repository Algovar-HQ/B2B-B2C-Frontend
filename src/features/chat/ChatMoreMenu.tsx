// coding-standard: maintained
"use client";

import { Ban, Bell, BellOff, Ellipsis, Pin, PinOff, Trash2 } from "lucide-react";
import { useState, type ReactNode } from "react";
import { ConfirmDialog, Popover } from "@/components/common";
import { Button } from "@/components/ui";
import { deleteConversation, toggleBlocked, toggleMuted, togglePinned } from "@/stores/chat.store";
import type { ChatContact } from "@/types/chat";
import { chatToolClassName } from "./chatToolClassName";

type ChatMoreMenuProps = { contact: ChatContact; pinned: boolean; muted: boolean; blocked: boolean };

/** Pin, mute, block or delete the conversation, for this visit: no chat service keeps them yet. */
export default function ChatMoreMenu({ contact, pinned, muted, blocked }: ChatMoreMenuProps) {
  const [open, setOpen] = useState(false);
  // The questions open after the menu closed: a dialog inside it would close with it.
  const [asking, setAsking] = useState<"block" | "delete">();

  const item = (label: string, icon: ReactNode, run: () => void) => (
    <li>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => {
          setOpen(false);
          run();
        }}
        className="w-full justify-start gap-2 font-normal"
      >
        {icon}
        {label}
      </Button>
    </li>
  );

  return (
    <>
      <Popover
        open={open}
        onOpenChange={setOpen}
        title="Conversation options"
        hideTitle
        triggerLabel={
          <>
            <Ellipsis aria-hidden="true" className="size-5" />
            <span className="sr-only">More options</span>
          </>
        }
        triggerClassName={chatToolClassName}
        className="w-40 p-1"
      >
        <ul>
          {item(
            pinned ? "Unpin" : "Pin to top",
            pinned ? <PinOff aria-hidden="true" className="size-4" /> : <Pin aria-hidden="true" className="size-4" />,
            () => togglePinned(contact.slug),
          )}
          {item(
            blocked ? "Unblock" : "Block",
            <Ban aria-hidden="true" className="size-4" />,
            () => (blocked ? toggleBlocked(contact.slug) : setAsking("block")),
          )}
          {item("Delete", <Trash2 aria-hidden="true" className="size-4" />, () => setAsking("delete"))}
          {item(
            muted ? "Unmute" : "Mute",
            muted ? <Bell aria-hidden="true" className="size-4" /> : <BellOff aria-hidden="true" className="size-4" />,
            () => toggleMuted(contact.slug),
          )}
        </ul>
      </Popover>
      <ConfirmDialog
        open={asking === "block"}
        onOpenChange={(next) => !next && setAsking(undefined)}
        title={`Block ${contact.name}?`}
        description="You can no longer write to each other until you unblock them."
        confirmLabel="Block"
        onConfirm={async () => toggleBlocked(contact.slug)}
      />
      <ConfirmDialog
        open={asking === "delete"}
        onOpenChange={(next) => !next && setAsking(undefined)}
        title="Delete this conversation?"
        description="It leaves your list. Writing to them again brings it back."
        confirmLabel="Delete"
        onConfirm={async () => deleteConversation(contact.slug)}
      />
    </>
  );
}
