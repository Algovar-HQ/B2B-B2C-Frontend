// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { ManufacturersView } from "@/components/manufacturers";

export const metadata: Metadata = {
  title: "Manufacturers",
  description: "Find manufacturers by category and see their products and prices.",
};

export default function ManufacturersPage({ searchParams }: PageProps<"/manufacturers">) {
  return (
    <>
      <h1 className="mb-2 text-xl font-semibold text-foreground">Manufacturers</h1>
      <Suspense fallback={<LoadingText>Loading manufacturers</LoadingText>}>
        <ManufacturersView searchParams={searchParams} />
      </Suspense>
    </>
  );
}
