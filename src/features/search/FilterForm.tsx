// coding-standard: maintained
import Form from "next/form";
import type { ReactNode } from "react";
import { Button, Checkbox, Input, Label, Legend, Paragraph, Radio, TextLink } from "@/components/ui";
import { countryName } from "@/lib/countryName";
import type { SearchFacets } from "@/services/products";
import { chipValues, type ProductSearch } from "@/schemas/productSearch.schema";
import { searchHref, specParam } from "@/lib/searchHref";
import type { SearchText } from "@/types/searchText";
import SubmitOnChange from "./SubmitOnChange";

type FilterFormProps = {
  search: ProductSearch;
  facets: SearchFacets;
  text: Pick<SearchText, "filters" | "drawer">;
  /** Page the filters apply to. */
  action?: string;
  /** In a column beside the results: a box applies at once, a field with OK, as on the reference site. */
  side?: boolean;
};

const optionClassName = "flex min-h-11 items-center gap-2 text-sm font-normal lg:min-h-8";

/** Titled group of the panel, with a line below. */
function Group({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <fieldset className="border-b border-border pb-4">
      {title && <Legend className="mb-2 text-lg font-semibold group-data-side/filters:text-base">{title}</Legend>}
      {children}
    </fieldset>
  );
}

/** Every filter of the results, in the side panel of More filters (it applies them all at once) or beside the results. */
export default function FilterForm({ search, facets, text: { filters, drawer: text }, action = "/search", side = false }: FilterFormProps) {
  const checkboxes = (name: keyof ProductSearch, options: { value: string; label: string }[], chosen: string[]) =>
    options.map(({ value, label }) => (
      <Label key={value} className={optionClassName}>
        <Checkbox name={name} value={value} defaultChecked={chosen.includes(value)} />
        {label}
      </Label>
    ));
  const okButton = side && (
    <Button type="submit" variant="outline" className="min-h-9 shrink-0 rounded-full border-foreground px-5">
      {text.ok}
    </Button>
  );

  return (
    // The key resets the uncontrolled fields when the URL changes.
    <Form key={JSON.stringify(search)} action={action} data-side={side || undefined} className="group/filters flex flex-col gap-4">
      <Input type="hidden" name="q" value={search.q} />
      <Input type="hidden" name="tab" value={search.tab} />
      <Input type="hidden" name="sort" value={search.sort} />
      {search.product && <Input type="hidden" name="product" value={search.product} />}

      {side && <SubmitOnChange />}
      <Group title={text.supplier}>
        <Label className={optionClassName}>
          <Checkbox name="manufacturer" defaultChecked={search.manufacturer === "on"} />
          {filters.manufacturer}
        </Label>
        <Label className={optionClassName}>
          <Checkbox name="minYears" value={chipValues.minYears} defaultChecked={search.minYears === chipValues.minYears} />
          {filters.years}
        </Label>
        <Label className={optionClassName}>
          <Checkbox name="inStock" defaultChecked={search.inStock === "on"} />
          {filters.inStock}
        </Label>
      </Group>

      {facets.categories.length > 0 && (
        <Group title={text.categories}>
          {facets.categories.map((category) => (
            <Label key={category} className={optionClassName}>
              <Radio name="category" value={category} defaultChecked={search.category === category} />
              {category}
            </Label>
          ))}
        </Group>
      )}

      <Group title={text.reviews}>
        <Paragraph size="xs" tone="subtle">{text.reviewsNote}</Paragraph>
        {text.ratings.map(({ value, label }) => (
          <Label key={value} className={optionClassName}>
            <Radio name="minRating" value={value} defaultChecked={search.minRating === value} />
            {label}
          </Label>
        ))}
      </Group>

      <Group title={text.minOrder}>
        <div className="flex items-center gap-2">
          <Input
            name="maxOrder"
            type="number"
            min={1}
            placeholder={text.minOrderPlaceholder}
            aria-label={text.minOrder}
            defaultValue={search.maxOrder}
          />
          {okButton}
        </div>
      </Group>

      <Group title={`${text.price} (${facets.currency})`}>
        <div className="flex items-center gap-2">
          <Input name="minPrice" type="number" min={0} step="any" placeholder="Min" aria-label="Minimum price" defaultValue={search.minPrice} />
          -
          <Input name="maxPrice" type="number" min={0} step="any" placeholder="Max" aria-label="Maximum price" defaultValue={search.maxPrice} />
          {okButton}
        </div>
      </Group>

      {facets.countries.length > 0 && (
        <Group title={text.countries}>
          {checkboxes(
            "country",
            facets.countries.map((country) => ({ value: country, label: countryName(country) })),
            search.country,
          )}
        </Group>
      )}

      {facets.brands.length > 0 && (
        <Group title={text.brands}>
          {checkboxes("brand", facets.brands.map((brand) => ({ value: brand, label: brand })), search.brand)}
        </Group>
      )}

      {facets.certificates.length > 0 && (
        <Group title={text.certificates}>
          {checkboxes(
            "certificate",
            facets.certificates.map((certificate) => ({ value: certificate, label: certificate })),
            search.certificate,
          )}
        </Group>
      )}

      {facets.specs.map(({ name, values }) => (
        <Group key={name} title={name}>
          {checkboxes("spec", values.map((value) => ({ value: specParam({ name, value }), label: value })), search.spec)}
        </Group>
      ))}

      {!side && (
        <div className="sticky -bottom-4 -mx-4 -mb-4 flex items-center justify-between gap-4 border-t border-border bg-surface px-4 py-4 sm:-bottom-6 sm:-mx-6 sm:-mb-6 sm:px-6">
          <TextLink href={searchHref({ q: search.q, tab: search.tab, sort: search.sort, product: search.product }, action)} className="text-foreground underline">
            {filters.clearAll}
          </TextLink>
          <Button type="submit" className="min-h-10 w-30 rounded-full">
            {text.apply}
          </Button>
        </div>
      )}
    </Form>
  );
}
