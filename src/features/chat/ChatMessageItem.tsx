// coding-standard: maintained
import { CircleAlert, FileText, IdCard } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Paragraph, Text } from "@/components/ui";
import { formatDate } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/types/chat";

const timeFormat = new Intl.DateTimeFormat("en", { hour: "numeric", minute: "2-digit" });

/** "1.4 MB" from a size in bytes. */
function fileSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** What the message holds: its text, or the card of a product, a picture, a file or a business card. */
function Body({ message }: { message: ChatMessage }) {
  switch (message.kind) {
    case "text":
      return <Paragraph className="whitespace-pre-wrap wrap-anywhere">{message.text}</Paragraph>;
    case "product":
      return (
        <Link
          href={`/products/${message.product?.slug}`}
          className="flex w-64 max-w-full gap-3 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
        >
          <Image src={message.product?.image} alt="" width={56} height={56} className="size-14 shrink-0 rounded-control bg-media object-cover" />
          <span className="min-w-0">
            <Text size="sm" className="line-clamp-2">{message.product?.title}</Text>
            <Text size="sm" strong className="block">{message.product?.price}</Text>
            <Text size="xs" tone="muted" className="block">{message.product?.moq}</Text>
          </span>
        </Link>
      );
    case "image":
      return (
        <Image
          src={message.src}
          alt={message.name}
          width={192}
          height={192}
          unoptimized
          className="max-h-48 w-auto max-w-48 rounded-control object-contain"
        />
      );
    case "file":
      return (
        <span className="flex w-56 max-w-full items-center gap-2">
          <FileText aria-hidden="true" className="size-8 shrink-0 text-muted-foreground" />
          <span className="min-w-0">
            <Text size="sm" className="block truncate">{message.name}</Text>
            <Text size="xs" tone="muted">{fileSize(message.size)}</Text>
          </span>
        </span>
      );
    case "card":
      return (
        <span className="flex w-56 max-w-full flex-col">
          <Text size="xs" tone="muted" className="mb-1 flex items-center gap-1">
            <IdCard aria-hidden="true" className="size-4" />
            Business card
          </Text>
          <Text strong>{message.card?.name}</Text>
          {message.card?.company && <Text size="sm">{message.card.company}</Text>}
          <Text size="sm" tone="muted">{message.card?.email}</Text>
          {message.card?.phone && <Text size="sm" tone="muted">{message.card.phone}</Text>}
        </span>
      );
  }
}

/** One message of the thread: the buyer's on the right, the contact's on the left. */
export default function ChatMessageItem({ message, contactName }: { message: ChatMessage; contactName: string }) {
  const mine = message.from === "buyer";
  // Messages written here carry the time; the sample conversations only their day.
  const written = message.date.includes("T");

  return (
    <li className={cn("flex max-w-4/5 flex-col gap-1", mine ? "items-end self-end" : "items-start")}>
      <Text className="sr-only">{mine ? "You" : contactName}:</Text>
      {/* Never wider than the thread: a long word or a card wraps or shrinks. */}
      <div className={cn("max-w-full min-w-0 rounded-xl px-3 py-2", mine ? "bg-primary-subtle" : "bg-surface")}>
        <Body message={message} />
      </div>
      <Text size="xs" tone="muted" className="flex items-center gap-1">
        {!message.delivered && (
          <>
            <CircleAlert aria-hidden="true" className="size-3.5 text-accent-solid" />
            Not delivered: chat is not available yet ·
          </>
        )}
        {written ? timeFormat.format(new Date(message.date)) : formatDate(message.date)}
      </Text>
    </li>
  );
}
