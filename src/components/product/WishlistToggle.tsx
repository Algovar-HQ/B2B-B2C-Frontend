// coding-standard: maintained
import type { WishlistItem } from "@/schemas/wishlist.schema";
import { getWishlist } from "@/services/wishlist";
import WishlistButton from "./WishlistButton";

/** Saves a product or a supplier. Reads the wishlist of the visitor, so it needs a `<Suspense>` around it. */
export default async function WishlistToggle({ kind, slug, className }: WishlistItem & { className?: string }) {
  return <WishlistButton kind={kind} slug={slug} saved={(await getWishlist(kind)).includes(slug)} className={className} />;
}
