// coding-standard: maintained
import Image from "next/image";
import type { ChatContact } from "@/types/chat";

/** Logo of the contact, or the first letter of its name. */
export default function ChatAvatar({ contact }: { contact: ChatContact }) {
  if (contact?.logo) {
    return (
      <Image
        src={contact.logo}
        alt=""
        width={36}
        height={36}
        className="size-9 shrink-0 rounded-full border border-border bg-surface object-contain"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold text-foreground"
    >
      {contact?.name?.charAt(0)?.toUpperCase()}
    </span>
  );
}
