// coding-standard: maintained
import { sanitize } from "@/lib/utils";
import { productSearchSchema } from "@/schemas/productSearch.schema";
import { getWorldwide } from "@/services/worldwide";
import type { WorldwideData } from "@/types/worldwide";
import CountryTabs from "./CountryTabs";
import IndustryHubs from "./IndustryHubs";
import VerifiedSuppliers from "./VerifiedSuppliers";
import WorldwideFeed from "./WorldwideFeed";
import WorldwidePicks from "./WorldwidePicks";

type WorldwideViewProps = Pick<PageProps<"/worldwide">, "searchParams"> & { text?: Partial<WorldwideData> };

/** Country tabs, then the hubs, the picks (all countries) or the verified suppliers (one), and the products. `?country=` picks one. */
export default async function WorldwideView({ searchParams, text }: WorldwideViewProps) {
  const { country } = productSearchSchema.parse(await searchParams);
  const worldwide = sanitize(await getWorldwide(country[0]));
  const picks = sanitize(worldwide.picks, "array");
  const suppliers = sanitize(worldwide.suppliers, "array");

  return (
    <>
      <CountryTabs countries={worldwide.countries} selected={worldwide.selected} text={text?.countries} />
      <IndustryHubs hubs={worldwide.hubs} text={text?.hubs} />
      {picks.length > 0 && <WorldwidePicks picks={picks} text={text?.picks} />}
      {suppliers.length > 0 && <VerifiedSuppliers suppliers={suppliers} title={text?.verified?.title} />}
      <WorldwideFeed products={worldwide.products} title={text?.feed?.title} />
    </>
  );
}
