// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { Title } from "@/components/ui";
import { WishlistView } from "@/features/wishlist";

export const metadata: Metadata = {
  title: "Wishlist",
  robots: { index: false },
};

export default function WishlistPage() {
  return (
    <>
      <Title level={1} className="mb-4">Wishlist</Title>
      <Suspense fallback={<LoadingText>Loading your wishlist</LoadingText>}>
        <WishlistView />
      </Suspense>
    </>
  );
}
