// coding-standard: maintained
import Link from "next/link";
import { EmptyState } from "@/components/common";
import { ChatForm } from "@/components/supplier";
import { Badge, Paragraph, Text, TextLink, Title } from "@/components/ui";
import { formatDate } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import { getConversations } from "@/services/account";

type MessagesViewProps = Pick<PageProps<"/account/messages">, "searchParams">;

/** Conversations on the left, the one chosen with `?with=<supplier>` on the right. */
export default async function MessagesView({ searchParams }: MessagesViewProps) {
  const { with: chosen } = await searchParams;
  const conversations = await getConversations();
  const current = conversations.find(({ supplier }) => supplier.slug === chosen) ?? conversations[0];

  if (!current) {
    return (
      <EmptyState
        text="You have no messages."
        href="/manufacturers"
        linkLabel="Find manufacturers"
      />
    );
  }
  return (
    <div className="grid rounded-surface border border-border bg-surface shadow-surface md:grid-cols-[1fr_2fr]">
      <nav
        aria-label="Conversations"
        className="border-b border-border md:border-r md:border-b-0"
      >
        {conversations.map(({ supplier, unread, messages }) => (
          <Link
            key={supplier.slug}
            href={`/account/messages?with=${supplier.slug}`}
            aria-current={supplier === current.supplier ? "true" : undefined}
            className={cn(
              "block border-b border-border p-4 text-sm last:border-b-0 hover:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
              supplier === current.supplier && "bg-surface-muted",
            )}
          >
            <span className="flex items-center justify-between gap-2">
              <Text strong>{supplier.name}</Text>
              {unread && <Badge variant="primary">New</Badge>}
            </span>
            <Text size="xs" tone="muted" className="mt-1 line-clamp-1">{messages.at(-1)?.text}</Text>
          </Link>
        ))}
      </nav>

      <section aria-labelledby="conversation" className="flex min-w-0 flex-col gap-4 p-4">
        <div>
          <Title level={3} as="h2" id="conversation">{current.supplier.name}</Title>
          <TextLink href={`/suppliers/${current.supplier.slug}`} size="xs">
            Company profile
          </TextLink>
        </div>
        <ul className="flex flex-col gap-3">
          {current.messages.map(({ from, date, text }) => (
            <li
              key={date + text}
              className={cn(
                "w-fit max-w-prose rounded-surface p-3",
                from === "buyer" ? "ml-auto bg-primary-subtle" : "bg-muted",
              )}
            >
              <Text className="sr-only">{from === "buyer" ? "You" : current.supplier.name}:</Text>
              <Paragraph>{text}</Paragraph>
              <Paragraph size="xs" tone="muted" className="mt-1">{formatDate(date)}</Paragraph>
            </li>
          ))}
        </ul>
        {/* The key empties the field when another conversation opens. */}
        <ChatForm key={current.supplier.slug} />
      </section>
    </div>
  );
}
