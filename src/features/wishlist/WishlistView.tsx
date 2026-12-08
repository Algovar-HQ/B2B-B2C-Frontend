// coding-standard: maintained
import { EmptyState, LinkTabs } from "@/components/common";
import { ProductList } from "@/components/product";
import SupplierList from "@/components/supplier/SupplierList";
import { Title } from "@/components/ui";
import { getProduct } from "@/services/products";
import { getSupplier } from "@/services/suppliers";
import { getWishlist } from "@/services/wishlist";

type WishlistViewProps = Pick<PageProps<"/account/wishlist">, "searchParams">;

/** Saved products, or saved suppliers with `?show=suppliers`. */
export default async function WishlistView({ searchParams }: WishlistViewProps) {
  const showSuppliers = (await searchParams).show === "suppliers";
  const [productSlugs, supplierSlugs] = await Promise.all([
    getWishlist("product"),
    getWishlist("supplier"),
  ]);
  const products = (await Promise.all(productSlugs.map(getProduct))).filter(
    (product) => product !== undefined,
  );
  const suppliers = (await Promise.all(supplierSlugs.map(getSupplier))).filter(
    (supplier) => supplier !== undefined,
  );

  return (
    <>
      <LinkTabs
        label="Favorites"
        items={[
          {
            label: `Products (${products.length})`,
            href: "/account/wishlist",
            active: !showSuppliers,
          },
          {
            label: `Suppliers (${suppliers.length})`,
            href: "/account/wishlist?show=suppliers",
            active: showSuppliers,
          },
        ]}
      />
      <Title level={2} className="sr-only">
        {showSuppliers ? "Saved suppliers" : "Saved products"}
      </Title>
      <div className="mt-6">
        {showSuppliers ? (
          suppliers.length > 0 ? (
            <SupplierList suppliers={suppliers} />
          ) : (
            <EmptyState
              text="You have not saved any suppliers."
              href="/manufacturers"
              linkLabel="Find manufacturers"
            />
          )
        ) : products.length > 0 ? (
          <ProductList products={products} />
        ) : (
          <EmptyState
            text="You have not saved any products."
            href="/search"
            linkLabel="Browse products"
          />
        )}
      </div>
    </>
  );
}
