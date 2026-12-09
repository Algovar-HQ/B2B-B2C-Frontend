// coding-standard: maintained
"use client";

import { Smile } from "lucide-react";
import { useState } from "react";
import { useFormContext } from "react-hook-form";
import { Popover } from "@/components/common";
import { Button } from "@/components/ui";
import type { ChatDetails } from "@/schemas/chat.schema";
import { chatToolClassName } from "./chatToolClassName";

const EMOJI = [
  "😀", "😁", "😂", "😊", "😍", "😎", "🤔", "😅", "😉", "🙂",
  "🙏", "👍", "👎", "👏", "🤝", "💪", "👌", "✅", "❌", "⭐",
  "🔥", "🎉", "💯", "📦", "🚚", "💰", "📷", "📄", "⏰", "❤️",
];

/** Adds an emoji to the end of the message. Only inside the message `Form`. */
export default function EmojiPicker() {
  const [open, setOpen] = useState(false);
  const { getValues, setValue, setFocus } = useFormContext<ChatDetails>();

  function add(emoji: string) {
    setValue("message", `${getValues("message")}${emoji}`, { shouldDirty: true });
    setOpen(false);
    setFocus("message");
  }

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      title="Emoji"
      hideTitle
      triggerLabel={
        <>
          <Smile aria-hidden="true" className="size-5" />
          <span className="sr-only">Emoji</span>
        </>
      }
      triggerClassName={chatToolClassName}
      className="w-auto p-2"
    >
      <div className="grid grid-cols-10 gap-0.5">
        {EMOJI.map((emoji) => (
          <Button key={emoji} variant="ghost" size="icon-sm" aria-label={`Add ${emoji}`} onClick={() => add(emoji)} className="text-lg">
            {emoji}
          </Button>
        ))}
      </div>
    </Popover>
  );
}
