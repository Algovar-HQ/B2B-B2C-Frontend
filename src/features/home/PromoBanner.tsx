// coding-standard: maintained
import Link from "next/link";
import { Button, Paragraph, Title } from "@/components/ui";
import type { Promotion } from "@/types/homepage";

export default function PromoBanner({ promotion }: { promotion: Promotion }) {
  return (
    <section className="flex flex-col gap-4 rounded-surface hero-gradient border border-border p-5 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-start lg:justify-center">
      <div>
        <Paragraph size="xs" tone="accent" strong>
          {promotion.eyebrow}
        </Paragraph>
        <Title level={2} className="mt-1">
          {promotion.title}
        </Title>
        <Paragraph tone="muted" className="mt-1">
          {promotion.description}
        </Paragraph>
      </div>
      <Button asChild variant="secondary">
        <Link href={promotion.href}>{promotion.ctaLabel}</Link>
      </Button>
    </section>
  );
}
