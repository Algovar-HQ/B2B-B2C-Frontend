// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { AccountHeading } from "@/components/layout";
import { MessagesView } from "@/features/messages";

export const metadata: Metadata = {
  title: "Messages",
  robots: { index: false },
};

export default function MessagesPage({ searchParams }: PageProps<"/account/messages">) {
  return (
    <>
      <AccountHeading sample title="Messages" />
      <Suspense fallback={<LoadingText>Loading your messages</LoadingText>}>
        <MessagesView searchParams={searchParams} />
      </Suspense>
    </>
  );
}
