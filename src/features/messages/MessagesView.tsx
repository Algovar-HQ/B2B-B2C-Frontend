// coding-standard: maintained
import Link from "next/link";
import { EmptyState, LinkTabs } from "@/components/common";
import { ChatForm } from "@/components/supplier";
import { Paragraph, Text, TextLink, Title } from "@/components/ui";
import { formatDate } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import { getConversations } from "@/services/account";

type MessagesViewProps = Pick<PageProps<"/account/messages">, "searchParams">;

/**
 * Messenger as on the reference site: the inbox on the left with All and Unread, each supplier with its first letter,
 * the date and the last message; the conversation chosen with `?with=<supplier>` on the right.
 */
export default async function MessagesView({ searchParams }: MessagesViewProps) {
  const { with: chosen, show } = await searchParams;
  const conversations = await getConversations();
  const unreadOnly = show === "unread";
  const listed = unreadOnly ? conversations.filter(({ unread }) => unread) : conversations;
  const current = conversations.find(({ supplier }) => supplier.slug === chosen) ?? listed[0] ?? conversations[0];

  if (!current) {
    return <EmptyState text="You have no messages." href="/manufacturers" linkLabel="Find manufacturers" />;
  }
  return (
    <div className="grid min-h-full grid-cols-1 md:grid-cols-[18.75rem_minmax(0,1fr)]">
      <div className="border-b border-border pb-4 md:border-r md:border-b-0 md:pr-4">
        <Title level={4} as="h1" className="leading-5.5 font-bold">Inbox</Title>
        <div className="mt-4">
          <LinkTabs
            chips
            label="Conversations shown"
            items={[
              { label: "All", href: "/account/messages", active: !unreadOnly },
              { label: "Unread", href: "/account/messages?show=unread", active: unreadOnly },
            ]}
          />
        </div>
        <nav aria-label="Conversations" className="mt-3 flex flex-col">
          {listed.map(({ supplier, unread, messages }) => (
            <Link
              key={supplier.slug}
              href={`/account/messages?${new URLSearchParams({ with: supplier.slug, ...(unreadOnly && { show: "unread" }) })}`}
              aria-current={supplier.slug === current.supplier.slug ? "true" : undefined}
              className={cn(
                "flex gap-3 rounded-xl p-3 hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring",
                supplier.slug === current.supplier.slug && "bg-muted",
              )}
            >
              <Text
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-subtle font-bold text-primary-text"
              >
                {supplier.name.charAt(0)}
              </Text>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <Text strong className="truncate">{supplier.name}</Text>
                  <Text size="xs" tone="muted" className="shrink-0">{formatDate(messages.at(-1)?.date ?? "")}</Text>
                </span>
                <span className="flex items-center gap-2">
                  <Text size="xs" tone="muted" className="line-clamp-1 flex-1">{messages.at(-1)?.text}</Text>
                  {unread && (
                    <span className="size-2 shrink-0 rounded-full bg-sale">
                      <span className="sr-only">Unread</span>
                    </span>
                  )}
                </span>
              </span>
            </Link>
          ))}
          {listed.length === 0 && <Paragraph tone="muted" className="p-3">No unread messages.</Paragraph>}
        </nav>
      </div>

      <section aria-labelledby="conversation" className="flex min-w-0 flex-col gap-4 pt-4 md:pt-0 md:pl-6">
        <div className="border-b border-border pb-3">
          <Title level={4} as="h2" id="conversation" className="leading-5.5 font-bold">{current.supplier.name}</Title>
          <TextLink href={`/suppliers/${current.supplier.slug}`} size="xs">
            Company profile
          </TextLink>
        </div>
        <ul className="flex flex-1 flex-col gap-3">
          {current.messages.map(({ from, date, text }) => (
            <li
              key={date + text}
              className={cn(
                "w-fit max-w-prose rounded-xl p-3",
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
