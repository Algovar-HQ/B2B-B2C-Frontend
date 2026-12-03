// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { Title } from "@/components/ui";
import { WorldwideView } from "@/features/worldwide";

export const metadata: Metadata = {
  title: "Worldwide",
  description: "Browse products by supplier country.",
};

export default function WorldwidePage({ searchParams }: PageProps<"/worldwide">) {
  return (
    <>
      <Title level={1} className="mb-2">Products by supplier country</Title>
      <Suspense fallback={<LoadingText>Loading products</LoadingText>}>
        <WorldwideView searchParams={searchParams} />
      </Suspense>
    </>
  );
}
