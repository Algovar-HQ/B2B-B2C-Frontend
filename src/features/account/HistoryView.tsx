// coding-standard: maintained
import { EmptyState } from "@/components/common";
import { ProductList } from "@/components/product";
import { Paragraph, Title } from "@/components/ui";
import { getHistory } from "@/services/history";
import ClearHistory from "./ClearHistory";

export default async function HistoryView() {
  const products = await getHistory();

  if (products.length === 0) {
    return (
      <EmptyState
        text="You have not looked at any products on this device."
        href="/search"
        linkLabel="Browse products"
      />
    );
  }
  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6">
        <Paragraph tone="muted">Kept on this device only, newest first.</Paragraph>
        <ClearHistory />
      </div>
      <Title level={2} className="sr-only">Viewed products</Title>
      <ProductList products={products} />
    </>
  );
}
