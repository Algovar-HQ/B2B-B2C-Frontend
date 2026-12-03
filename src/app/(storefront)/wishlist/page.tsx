// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { WishlistView } from "@/features/wishlist";

export const metadata: Metadata = {
  title: "Wishlist",
  robots: { index: false },
};

export default function WishlistPage() {
  return (
    <>
      <h1 className="mb-4 text-xl font-semibold text-foreground">Wishlist</h1>
      <Suspense fallback={<LoadingText>Loading your wishlist</LoadingText>}>
        <WishlistView />
      </Suspense>
    </>
  );
}
