// coding-standard: maintained
import { Paragraph } from "@/components/ui";
import { getProfile } from "@/services/account";
import { getMarkets } from "@/services/markets";
import TaxForm from "./TaxForm";

export default async function TaxView() {
  const [markets, { country }] = await Promise.all([getMarkets(), getProfile()]);

  return (
    <div className="max-w-xl">
      <Paragraph tone="muted" className="mb-6">
        For companies. Your tax ID appears on invoices. An exemption applies to new orders only after
        we have checked the certificate.
      </Paragraph>
      <TaxForm markets={markets} country={country} />
    </div>
  );
}
