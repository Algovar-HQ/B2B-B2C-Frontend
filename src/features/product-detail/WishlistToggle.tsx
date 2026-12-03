// coding-standard: maintained
import { getWishlist } from "@/services/wishlist";
import WishlistButton from "./WishlistButton";

/** Reads the wishlist of the visitor, so it needs a `<Suspense>` around it. */
export default async function WishlistToggle({ slug }: { slug: string }) {
  return <WishlistButton slug={slug} saved={(await getWishlist()).includes(slug)} />;
}
