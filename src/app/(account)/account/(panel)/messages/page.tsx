// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { MessagesView } from "@/features/messages";

export const metadata: Metadata = {
  title: "Messages",
  robots: { index: false },
};

export default function MessagesPage({ searchParams }: PageProps<"/account/messages">) {
  return (
    <Suspense fallback={<LoadingText>Loading your messages</LoadingText>}>
      <MessagesView searchParams={searchParams} />
    </Suspense>
  );
}
