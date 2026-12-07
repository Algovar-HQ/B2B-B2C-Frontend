// coding-standard: maintained
import { getDestination } from "@/services/destination";
import { getMarkets } from "@/services/markets";
import { getProduct, getSearchFacets } from "@/services/products";
import { getUnits } from "@/services/units";
import { wholeNumberText } from "@/schemas/fields.schema";
import RfqForm from "./RfqForm";

type RfqViewProps = Pick<PageProps<"/rfq">, "searchParams">;

/** `?product=<slug>&quantity=<number>` fills in what the buyer chose on the product page. */
export default async function RfqView({ searchParams }: RfqViewProps) {
  const { product: slug, quantity } = await searchParams;
  const [markets, units, { currency }, destination, product] = await Promise.all([
    getMarkets(),
    getUnits(),
    getSearchFacets(),
    getDestination(),
    typeof slug === "string" ? getProduct(slug) : undefined,
  ]);

  const chosenQuantity = wholeNumberText.safeParse(quantity).data;

  return (
    <RfqForm
      // The key starts a fresh form when the buyer arrives with another product or quantity.
      key={`${product?.slug}-${chosenQuantity}`}
      markets={markets}
      units={units}
      currency={product?.currency ?? currency}
      country={destination?.market?.country}
      initial={
        product && {
          product: product.title,
          quantity: chosenQuantity ?? String(product.minOrder),
          unit: product.unit,
        }
      }
    />
  );
}
