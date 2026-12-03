// coding-standard: maintained
import { getDestination } from "@/services/destination";
import { getMarkets } from "@/services/markets";
import { getProduct, getSearchFacets } from "@/services/products";
import { getUnits } from "@/services/units";
import RfqForm from "./RfqForm";

type RfqViewProps = Pick<PageProps<"/rfq">, "searchParams">;

/** `?product=<slug>` fills in the product the buyer was looking at. */
export default async function RfqView({ searchParams }: RfqViewProps) {
  const { product: slug } = await searchParams;
  const [markets, units, { currency }, destination, product] = await Promise.all([
    getMarkets(),
    getUnits(),
    getSearchFacets(),
    getDestination(),
    typeof slug === "string" ? getProduct(slug) : undefined,
  ]);

  return (
    <RfqForm
      // The key starts a fresh form when the buyer arrives from another product.
      key={product?.slug}
      markets={markets}
      units={units}
      currency={product?.currency ?? currency}
      country={destination?.country}
      initial={
        product && {
          product: product.title,
          quantity: String(product.minOrder),
          unit: product.unit,
        }
      }
    />
  );
}
