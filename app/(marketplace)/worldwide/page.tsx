// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { WorldwideView } from "@/components/worldwide";

export const metadata: Metadata = {
  title: "Worldwide",
  description: "Browse products by supplier country.",
};

export default function WorldwidePage({ searchParams }: PageProps<"/worldwide">) {
  return (
    <>
      <h1 className="mb-2 text-xl font-semibold text-foreground">Products by supplier country</h1>
      <Suspense fallback={<LoadingText>Loading products</LoadingText>}>
        <WorldwideView searchParams={searchParams} />
      </Suspense>
    </>
  );
}
