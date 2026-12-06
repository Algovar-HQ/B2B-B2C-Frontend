// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { SideToolbar } from "@/components/layout";
import { Title } from "@/components/ui";
import { WorldwideGuide, WorldwideView } from "@/features/worldwide";
import { getWorldwideText } from "@/services/worldwide";

export const metadata: Metadata = {
  title: "Worldwide",
  description: "Browse products by supplier country.",
};

export default async function WorldwidePage({ searchParams }: PageProps<"/worldwide">) {
  const text = await getWorldwideText();

  return (
    <>
      <Title level={1} className="sr-only">Worldwide</Title>
      {/* Never narrower than 1200px from `lg`, as the home page. */}
      <div className="lg:min-w-300">
        <WorldwideGuide guide={text.guide} />
        <Suspense fallback={<LoadingText>Loading products</LoadingText>}>
          <WorldwideView searchParams={searchParams} text={text} />
        </Suspense>
      </div>
      <SideToolbar />
    </>
  );
}
