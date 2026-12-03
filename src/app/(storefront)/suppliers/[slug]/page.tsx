// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { SupplierProfile } from "@/features/supplier-profile";
import { getSupplier, getSuppliers } from "@/services/suppliers";

type SupplierPageProps = PageProps<"/suppliers/[slug]">;

export async function generateStaticParams() {
  return (await getSuppliers()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: SupplierPageProps): Promise<Metadata> {
  const supplier = await getSupplier((await params).slug);
  return { title: supplier?.name ?? "Supplier not found" };
}

export default function SupplierPage({ params }: SupplierPageProps) {
  return (
    <Suspense fallback={<LoadingText>Loading the supplier</LoadingText>}>
      <SupplierProfile params={params} />
    </Suspense>
  );
}
