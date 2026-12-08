// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { HelpTopic } from "@/features/help";
import { getHelpSlugs, getHelpTopic } from "@/services/help";

type HelpPageProps = PageProps<"/help/[topic]">;

export async function generateStaticParams() {
  const slugs = await getHelpSlugs();
  return slugs.map((topic) => ({ topic }));
}

export async function generateMetadata({ params }: HelpPageProps): Promise<Metadata> {
  const topic = await getHelpTopic((await params).topic);
  return { title: topic?.title ?? "Help topic not found" };
}

export default function HelpPage({ params }: HelpPageProps) {
  return (
    <Suspense fallback={<LoadingText>Loading the topic</LoadingText>}>
      <HelpTopic params={params} />
    </Suspense>
  );
}
