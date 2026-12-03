// coding-standard: maintained
import { notFound } from "next/navigation";
import { AttributeTable, Breadcrumb } from "@/components/common";
import { AccountHeading } from "@/components/layout";
import { ChatButton } from "@/components/supplier";
import { Paragraph, Text, TextLink, Title } from "@/components/ui";
import { countryName } from "@/lib/countryName";
import { formatDate } from "@/lib/formatDate";
import { formatMoney } from "@/lib/formatMoney";
import { formatQuantity } from "@/lib/formatQuantity";
import { quoteStatusLabels } from "@/lib/quoteStatus";
import { getQuoteRequest } from "@/services/account";
import { getSearchFacets } from "@/services/products";
import { AcceptQuote, CloseRequest } from "./QuoteActions";

type QuoteDetailsProps = Pick<PageProps<"/account/quotes/[id]">, "params">;

/** The request and the quotes of suppliers side by side. Accepting one creates the order. */
export default async function QuoteDetails({ params }: QuoteDetailsProps) {
  const [request, { currency }] = await Promise.all([
    params.then(({ id }) => getQuoteRequest(id)),
    getSearchFacets(),
  ]);
  if (!request) notFound();
  const { id, product, quantity, unit, details, country, created, status, quotes } = request;

  return (
    <>
      <Breadcrumb items={[{ label: "Quote requests", href: "/account/quotes" }, { label: id }]} />
      <AccountHeading sample title={product}>
        {(status === "open" || status === "quoted") && <CloseRequest id={id} />}
      </AccountHeading>
      <AttributeTable
        title="Your request"
        titleTag="h2"
        items={[
          { name: "Status", value: quoteStatusLabels[status] },
          { name: "Quantity", value: formatQuantity(quantity, unit) },
          { name: "Destination", value: countryName(country) },
          { name: "Sent", value: formatDate(created) },
          { name: "Requirements", value: details },
        ]}
      />
      <Title level={2} className="mb-4">Quotes</Title>
      {quotes.length > 0 ? (
        <ul className="grid gap-4 md:grid-cols-2">
          {quotes.map((quote) => (
            <li
              key={quote.id}
              className="flex flex-col gap-3 rounded-surface border border-border bg-surface p-4 shadow-surface"
            >
              <TextLink href={`/suppliers/${quote.supplier.slug}`} size="sm">
                {quote.supplier.name}
              </TextLink>
              <div>
                <Text size="xl" strong className="font-mono">
                  {formatMoney(quote.unitPrice, currency)}
                </Text>{" "}
                <Text size="sm" tone="muted">per {unit}</Text>
              </div>
              <Paragraph>
                From {formatQuantity(quote.minQuantity, unit)}, {quote.leadTimeDays} days to dispatch
              </Paragraph>
              <Paragraph tone="muted">{quote.terms}</Paragraph>
              <Paragraph size="xs" tone="muted">Valid until {formatDate(quote.validUntil)}</Paragraph>
              <div className="mt-auto flex flex-wrap gap-3">
                <AcceptQuote id={quote.id} supplierName={quote.supplier.name} />
                <ChatButton name={quote.supplier.name} responseTime={quote.supplier.responseTime} />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <Paragraph tone="muted">No supplier has answered yet.</Paragraph>
      )}
    </>
  );
}
