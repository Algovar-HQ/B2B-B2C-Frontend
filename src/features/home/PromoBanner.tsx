import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Promotion } from "@/types";

export default function PromoBanner({ promotion }: { promotion: Promotion }) {
  return (
    <Card className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <Badge variant="accent">{promotion.eyebrow}</Badge>
        <h2 className="text-xl font-semibold text-foreground">
          {promotion.title}
        </h2>
        <p className="text-sm text-muted-foreground">
          {promotion.description}
        </p>
      </div>
      <Button asChild variant="secondary">
        <Link href={promotion.href}>{promotion.ctaLabel}</Link>
      </Button>
    </Card>
  );
}
