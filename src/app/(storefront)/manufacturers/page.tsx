// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { Title } from "@/components/ui";
import { ManufacturersView } from "@/features/manufacturers";

export const metadata: Metadata = {
  title: "Manufacturers",
  description: "Find manufacturers by category and see their products and prices.",
};

export default function ManufacturersPage({ searchParams }: PageProps<"/manufacturers">) {
  return (
    <>
      <Title level={1} className="mb-2">Manufacturers</Title>
      <Suspense fallback={<LoadingText>Loading manufacturers</LoadingText>}>
        <ManufacturersView searchParams={searchParams} />
      </Suspense>
    </>
  );
}
