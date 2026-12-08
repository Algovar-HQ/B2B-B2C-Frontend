// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { AccountHeading } from "@/components/layout";
import { WishlistView } from "@/features/wishlist";

export const metadata: Metadata = {
  title: "Favorites",
  robots: { index: false },
};

export default function WishlistPage({ searchParams }: PageProps<"/account/wishlist">) {
  return (
    <>
      <AccountHeading title="Favorites" />
      <Suspense fallback={<LoadingText>Loading your wishlist</LoadingText>}>
        <WishlistView searchParams={searchParams} />
      </Suspense>
    </>
  );
}
