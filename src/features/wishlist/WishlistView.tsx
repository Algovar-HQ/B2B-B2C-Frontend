// coding-standard: maintained
import { EmptyState } from "@/components/common";
import { ProductList } from "@/components/product";
import { Title } from "@/components/ui";
import { getProduct } from "@/services/products";
import { getWishlist } from "@/services/wishlist";

export default async function WishlistView() {
  const products = (await Promise.all((await getWishlist()).map(getProduct))).filter(
    (product) => product !== undefined,
  );

  if (products.length === 0) {
    return (
      <EmptyState
        text="You have not saved any products."
        href="/search"
        linkLabel="Browse products"
      />
    );
  }
  return (
    <>
      <Title level={2} className="sr-only">Saved products</Title>
      <ProductList products={products} />
    </>
  );
}
