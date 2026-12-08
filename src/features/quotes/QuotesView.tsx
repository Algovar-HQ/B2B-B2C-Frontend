// coding-standard: maintained
import { FileSearch, Plus } from "lucide-react";
import Link from "next/link";
import { Badge, Button, Paragraph, Text } from "@/components/ui";
import { formatDate } from "@/lib/formatDate";
import { formatQuantity } from "@/lib/formatQuantity";
import { quoteStatusLabels } from "@/lib/quoteStatus";
import { cn, sanitize } from "@/lib/utils";
import { getQuoteRequests } from "@/services/account";

const tabClassName = "-mb-px rounded-t-xl border px-5 py-2.5 focus-visible:outline-2 focus-visible:outline-ring";
const cellClassName = "px-3 py-4 align-middle sm:px-5";

/**
 * Quote requests as the reference site lists them: folder tabs with the messages, the button for a new request, then a
 * table of the requests with the suppliers that answered and the status.
 */
export default async function QuotesView() {
  const requests = sanitize(await getQuoteRequests(), "array");

  return (
    <>
      <nav aria-label="Messages and quote requests" className="flex gap-1 border-b border-border">
        <Link
          href="/account/messages"
          className={cn(tabClassName, "border-transparent bg-muted text-muted-foreground hover:text-foreground")}
        >
          Messages
        </Link>
        <Link
          href="/account/quotes"
          aria-current="page"
          className={cn(tabClassName, "border-border border-b-surface bg-surface font-semibold")}
        >
          Quote requests
        </Link>
      </nav>
      <Button asChild variant="cta" size="md" className="mt-5 min-h-8 px-3">
        <Link href="/rfq">
          <Plus aria-hidden="true" className="size-4" />
          Request a quote
        </Link>
      </Button>
      <table className="mt-5 w-full text-left">
        <thead className="bg-muted">
          <tr>
            <th scope="col" className="h-10 px-3 font-normal sm:px-5">Request</th>
            <th scope="col" className="hidden h-10 px-5 font-normal sm:table-cell">Quotes from</th>
            <th scope="col" className="h-10 px-3 text-right font-normal sm:px-5">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {requests.map((request) => (
            <tr key={request?.id}>
              <td className={cellClassName}>
                <Link
                  href={`/account/quotes/${request?.id}`}
                  className="font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {request?.product}
                </Link>
                <Paragraph size="xs" tone="muted" className="mt-1">
                  {request?.id} · {formatQuantity(request?.quantity, request?.unit)} · {formatDate(request?.created)}
                </Paragraph>
              </td>
              <td className={cn(cellClassName, "hidden sm:table-cell")}>
                {sanitize(request?.quotes, "array")
                  .map((quote) => quote?.supplier?.name)
                  .join(", ") || <Text tone="muted">No quotes yet</Text>}
              </td>
              <td className={cn(cellClassName, "text-right")}>
                <Badge variant={request?.status === "quoted" ? "primary" : "default"}>
                  {quoteStatusLabels[request?.status]}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {requests.length === 0 && (
        <div className="flex flex-col items-center gap-3 py-16">
          <FileSearch aria-hidden="true" className="size-14 text-primary-text" />
          <Paragraph>You have not asked for a quote yet.</Paragraph>
        </div>
      )}
    </>
  );
}
