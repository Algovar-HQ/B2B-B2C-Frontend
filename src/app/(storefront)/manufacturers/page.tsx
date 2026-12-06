// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { SideToolbar } from "@/components/layout";
import { Title } from "@/components/ui";
import { WelcomeBar } from "@/features/home";
import { ManufacturersHub, ManufacturersView } from "@/features/manufacturers";
import { getManufacturersPage } from "@/services/manufacturers";

export const metadata: Metadata = {
  title: "Manufacturers",
  description: "Find manufacturers by category and see their products and prices.",
};

export default async function ManufacturersPage({ searchParams }: PageProps<"/manufacturers">) {
  const text = await getManufacturersPage();

  return (
    <>
      <Title level={1} className="sr-only">Manufacturers</Title>
      {/* Never narrower than 1200px from `lg`, as the home page. */}
      <div className="lg:min-w-300">
        <WelcomeBar welcome={text.welcome} className="min-h-25" />
        <div className="-mb-6 pb-10 bleed-muted">
          <ManufacturersHub text={text} />
          <Suspense fallback={<LoadingText>Loading manufacturers</LoadingText>}>
            <ManufacturersView searchParams={searchParams} text={text.list} />
          </Suspense>
        </div>
      </div>
      <SideToolbar />
    </>
  );
}
