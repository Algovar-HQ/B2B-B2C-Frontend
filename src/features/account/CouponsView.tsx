// coding-standard: maintained
import { z } from "zod";
import { EmptyState, LinkTabs } from "@/components/common";
import { Badge, Paragraph, Text } from "@/components/ui";
import { formatDate } from "@/lib/formatDate";
import { formatMoney } from "@/lib/formatMoney";
import { getCoupons } from "@/services/account";
import { getSearchFacets } from "@/services/products";
import { getSupplier } from "@/services/suppliers";

type CouponsViewProps = Pick<PageProps<"/account/coupons">, "searchParams">;

const groups = [
  { value: "available", label: "Available" },
  { value: "used", label: "Used" },
  { value: "expired", label: "Expired" },
] as const;
const statusSchema = z.enum(["available", "used", "expired"]).catch("available");

/** Coupons of the marketplace and of single suppliers. */
export default async function CouponsView({ searchParams }: CouponsViewProps) {
  const status = statusSchema.parse((await searchParams).status);
  const [coupons, { currency }] = await Promise.all([getCoupons(), getSearchFacets()]);
  const shown = await Promise.all(
    coupons
      .filter((coupon) => coupon.status === status)
      .map(async (coupon) => ({
        ...coupon,
        supplierName: coupon.supplier && (await getSupplier(coupon.supplier))?.name,
      })),
  );

  return (
    <>
      <LinkTabs
        label="Coupon status"
        items={groups.map(({ value, label }) => ({
          label: `${label} (${coupons.filter((coupon) => coupon.status === value).length})`,
          href: `/account/coupons?status=${value}`,
          active: value === status,
        }))}
      />
      {shown.length > 0 ? (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {shown.map(({ code, amount, minimumOrder, validUntil, supplierName }) => (
            <li
              key={code}
              className="rounded-surface border border-border bg-surface p-4 shadow-surface"
            >
              <div className="flex items-center justify-between gap-3">
                <Text size="xl" strong className="font-mono">{formatMoney(amount, currency)}</Text>
                <Badge variant="outline">{code}</Badge>
              </div>
              <Paragraph className="mt-2">
                Orders over {formatMoney(minimumOrder, currency)}, {supplierName ?? "all suppliers"}
              </Paragraph>
              <Paragraph size="xs" tone="muted" className="mt-1">
                Valid until {formatDate(validUntil)}
              </Paragraph>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4">
          <EmptyState text="No coupons here." href="/search" linkLabel="Browse products" />
        </div>
      )}
      <Paragraph tone="muted" className="mt-6">Coupons cannot be used at checkout yet.</Paragraph>
    </>
  );
}
