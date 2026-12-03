// coding-standard: maintained
import Form from "next/form";
import { Button, Checkbox, Input, Label, Select } from "@/components/ui";
import { countryName } from "@/lib/countryName";
import type { SearchFacets } from "@/services/products";
import type { ProductSearch } from "@/schemas/productSearch.schema";

type FilterFormProps = {
  search: ProductSearch;
  facets: SearchFacets;
};

const fieldClassName = "flex flex-col gap-1.5";
const checkClassName = "flex min-h-11 items-center gap-2 text-sm font-normal lg:min-h-8";

export default function FilterForm({ search, facets }: FilterFormProps) {
  return (
    // The key resets the uncontrolled fields when the URL changes.
    <Form
      key={JSON.stringify(search)}
      action="/search"
      className="flex flex-col gap-5"
    >
      <Input type="hidden" name="q" value={search.q} />
      <Input type="hidden" name="tab" value={search.tab} />
      <Input type="hidden" name="sort" value={search.sort} />

      <Label className={fieldClassName}>
        Category
        <Select name="category" defaultValue={search.category}>
          <option value="">All categories</option>
          {facets.categories.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </Select>
      </Label>

      <fieldset>
        <legend className="mb-1.5 text-xs font-medium text-foreground">
          Price ({facets.currency})
        </legend>
        <div className="flex items-center gap-2">
          <Input
            name="minPrice"
            type="number"
            min={0}
            step="any"
            placeholder="Min"
            aria-label="Minimum price"
            defaultValue={search.minPrice}
          />
          <Input
            name="maxPrice"
            type="number"
            min={0}
            step="any"
            placeholder="Max"
            aria-label="Maximum price"
            defaultValue={search.maxPrice}
          />
        </div>
      </fieldset>

      <Label className={fieldClassName}>
        Minimum order, up to
        <Input
          name="maxOrder"
          type="number"
          min={1}
          placeholder="Any quantity"
          defaultValue={search.maxOrder}
        />
      </Label>

      <fieldset>
        <legend className="text-xs font-medium text-foreground">Brand</legend>
        {facets.brands.map((brand) => (
          <Label key={brand} className={checkClassName}>
            <Checkbox
              name="brand"
              value={brand}
              defaultChecked={search.brand.includes(brand)}
            />
            {brand}
          </Label>
        ))}
      </fieldset>

      <Label className={fieldClassName}>
        Supplier country
        <Select name="country" defaultValue={search.country}>
          <option value="">All countries</option>
          {facets.countries.map((country) => (
            <option key={country} value={country}>
              {countryName(country)}
            </option>
          ))}
        </Select>
      </Label>

      <Label className={checkClassName}>
        <Checkbox name="inStock" defaultChecked={search.inStock === "on"} />
        In stock only
      </Label>

      <Button type="submit">Apply filters</Button>
    </Form>
  );
}
