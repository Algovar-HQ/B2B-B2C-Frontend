// coding-standard: maintained
import Link from "next/link";
import { Panel } from "@/components/common";
import { ProductList } from "@/components/product";
import { Button, Paragraph, Text, TextLink, Title } from "@/components/ui";
import { countryName } from "@/lib/countryName";
import { accountNavigation } from "@/lib/navigation";
import { getConversations, getProfile, getQuoteRequests } from "@/services/account";
import { getHistory } from "@/services/history";

/** Who is signed in, what is new, and the way to every other page. */
export default async function AccountOverview() {
  const [profile, conversations, requests, history] = await Promise.all([
    getProfile(),
    getConversations(),
    getQuoteRequests(),
    getHistory(),
  ]);
  const unread = conversations.filter((conversation) => conversation.unread);
  const quoted = requests.filter(({ status }) => status === "quoted");

  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-4 md:grid-cols-3">
        <Panel title={profile.fullName}>
          <Paragraph className="wrap-break-word">{profile.email}</Paragraph>
          {profile.country && <Paragraph tone="muted">{countryName(profile.country)}</Paragraph>}
          <Button asChild variant="secondary" className="mt-4">
            <Link href="/account/settings">Account settings</Link>
          </Button>
        </Panel>
        <Panel title="Messages">
          <Paragraph>
            <Text strong>{unread.length}</Text> unread
          </Paragraph>
          <TextLink
            href="/account/messages"
            size="sm"
            className="inline-flex min-h-11 items-center"
          >
            Open messages
          </TextLink>
        </Panel>
        <Panel title="Quote requests">
          <Paragraph>
            <Text strong>{quoted.length}</Text> with new quotes
          </Paragraph>
          <TextLink href="/account/quotes" size="sm" className="inline-flex min-h-11 items-center">
            Compare quotes
          </TextLink>
        </Panel>
      </div>

      <section>
        <Title level={2} className="mb-4">Features</Title>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {accountNavigation
            .filter(({ title }) => title === "Features")
            .flatMap(({ items }) => items)
            .map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="flex min-h-14 items-center rounded-surface border border-border bg-surface p-4 text-sm shadow-surface hover:border-border-strong focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {label}
                </Link>
              </li>
            ))}
        </ul>
      </section>

      {history.length > 0 && (
        <section>
          <div className="mb-4 flex items-end justify-between gap-3">
            <Title level={2}>Recently viewed</Title>
            <TextLink href="/account/history" size="sm">View all</TextLink>
          </div>
          <ProductList products={history.slice(0, 4)} />
        </section>
      )}
    </div>
  );
}
