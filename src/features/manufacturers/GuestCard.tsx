// coding-standard: maintained
import { UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Button, Paragraph, Text, Title } from "@/components/ui";
import { getHistory } from "@/services/history";
import type { ManufacturersData } from "@/types/manufacturers";

const HISTORY_SHOWN = 2;

/** The last products this visitor opened, read from their cookie. */
async function History({ empty }: { empty: string }) {
  const products = (await getHistory()).slice(0, HISTORY_SHOWN);
  if (!products.length) return <Paragraph tone="muted" className="mt-3">{empty}</Paragraph>;

  return (
    <ul className="mt-3 flex gap-2">
      {products.map((product) => (
        <li key={product.slug}>
          <Link href={`/products/${product.slug}`} className="block focus-visible:outline-2 focus-visible:outline-ring">
            <Image src={product.image} alt={product.imageAlt} width={80} height={80} className="size-20 rounded-md bg-media object-cover" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Greeting of a visitor who is not signed in, sign in and join, the browsing history, and a quote request below. */
export default function GuestCard({ guest, quote }: Pick<ManufacturersData, "guest" | "quote">) {
  const roundClassName = "h-10 min-h-0 flex-1 rounded-full text-xs font-bold";

  return (
    <div className="flex flex-col gap-4">
      <section aria-label={guest.name} className="rounded-xl bg-surface p-4">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-muted text-subtle">
            <UserRound className="size-5" />
          </span>
          <span>
            <Text size="xs" className="block">{guest.welcome}</Text>
            <strong className="block text-base leading-6">{guest.name}</strong>
          </span>
        </div>
        <div className="mt-5 flex gap-5">
          <Button asChild variant="cta" className={roundClassName}>
            <Link href={guest.signIn.href}>{guest.signIn.label}</Link>
          </Button>
          <Button asChild variant="cta" className={roundClassName}>
            <Link href={guest.join.href}>{guest.join.label}</Link>
          </Button>
        </div>
        <Title level={4} as="h2" className="mt-6 leading-6 font-bold">{guest.history}</Title>
        <Suspense fallback={<Paragraph tone="muted" className="mt-3">{guest.historyEmpty}</Paragraph>}>
          <History empty={guest.historyEmpty} />
        </Suspense>
      </section>
      <section aria-label={quote.title} className="rounded-xl bg-surface p-4 text-center">
        <Paragraph size="xs" strong>{quote.title}</Paragraph>
        <Button asChild variant="outline" className="mt-4 h-10 min-h-0 w-full rounded-full border-foreground text-xs font-bold">
          <Link href={quote.href}>{quote.label}</Link>
        </Button>
      </section>
    </div>
  );
}
