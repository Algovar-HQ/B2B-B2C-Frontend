// coding-standard: maintained
import Link from "next/link";
import { ProductList } from "@/components/product";
import { Button } from "@/components/ui";
import { getProduct } from "@/services/products";
import { getWishlist } from "@/services/wishlist";

export default async function WishlistView() {
  const products = (await Promise.all((await getWishlist()).map(getProduct))).filter(
    (product) => product !== undefined,
  );

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-start gap-4">
        <p className="text-sm text-muted-foreground">You have not saved any products.</p>
        <Button asChild>
          <Link href="/search">Browse products</Link>
        </Button>
      </div>
    );
  }
  return <ProductList products={products} />;
}
