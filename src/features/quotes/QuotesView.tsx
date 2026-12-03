// coding-standard: maintained
import Link from "next/link";
import { EmptyState } from "@/components/common";
import { Badge, Paragraph, Title } from "@/components/ui";
import { formatDate } from "@/lib/formatDate";
import { formatQuantity } from "@/lib/formatQuantity";
import { quoteStatusLabels } from "@/lib/quoteStatus";
import { getQuoteRequests } from "@/services/account";

export default async function QuotesView() {
  const requests = await getQuoteRequests();

  if (requests.length === 0) {
    return (
      <EmptyState
        text="You have not asked for a quote."
        href="/rfq"
        linkLabel="Request a quote"
      />
    );
  }
  return (
    <ul className="flex flex-col gap-4">
      {requests.map(({ id, product, quantity, unit, created, status, quotes }) => (
        <li
          key={id}
          className="rounded-surface border border-border bg-surface p-4 shadow-surface"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Title level={4} as="h2">
              <Link
                href={`/account/quotes/${id}`}
                className="underline focus-visible:outline-2 focus-visible:outline-ring"
              >
                {product}
              </Link>
            </Title>
            <Badge variant={status === "quoted" ? "primary" : "default"}>
              {quoteStatusLabels[status]}
            </Badge>
          </div>
          <Paragraph size="xs" tone="muted" className="mt-2">
            {id}, {formatQuantity(quantity, unit)}, {formatDate(created)}, {formatQuantity(quotes.length, "quote")}
          </Paragraph>
        </li>
      ))}
    </ul>
  );
}
