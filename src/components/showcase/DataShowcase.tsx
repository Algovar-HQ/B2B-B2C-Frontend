import { Badge } from "@/components/ui/badge";
import ShowcaseSection from "./ShowcaseSection";

const rows = [
  { product: "Cotton t-shirt", price: "$4.20", status: "In stock", tone: "default" as const, moq: "10 pcs" },
  { product: "Smart watch", price: "$9.50", status: "Sale", tone: "accent" as const, moq: "5 pcs" },
  { product: "Desk lamp", price: "$6.40", status: "Low stock", tone: "primary" as const, moq: "50 pcs" },
  { product: "Lounge chair", price: "$42.00", status: "Sample", tone: "outline" as const, moq: "10 pcs" },
];

export default function DataShowcase() {
  return (
    <ShowcaseSection
      id="data"
      title="Tables and data"
      description="Dense, readable table styling for wholesale product and pricing tiers."
    >
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <caption className="pb-2 text-left text-xs text-muted-foreground">
            Sample wholesale price list
          </caption>
          <thead>
            <tr className="border-b border-border text-left">
              <th scope="col" className="px-3 py-2 font-semibold text-foreground">
                Product
              </th>
              <th scope="col" className="px-3 py-2 font-semibold text-foreground">
                Price
              </th>
              <th scope="col" className="px-3 py-2 font-semibold text-foreground">
                MOQ
              </th>
              <th scope="col" className="px-3 py-2 font-semibold text-foreground">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.product} className="border-b border-border">
                <th scope="row" className="px-3 py-2.5 text-left font-medium text-foreground">
                  {row.product}
                </th>
                <td className="px-3 py-2.5 font-mono font-semibold tabular-nums text-foreground">
                  {row.price}
                </td>
                <td className="px-3 py-2.5 text-muted-foreground">{row.moq}</td>
                <td className="px-3 py-2.5">
                  <Badge variant={row.tone}>{row.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="pt-2 text-xs text-muted-foreground">
              <td colSpan={4} className="px-3 py-2">
                Prices exclude shipping and taxes.
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </ShowcaseSection>
  );
}
