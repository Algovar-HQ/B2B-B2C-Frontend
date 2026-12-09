// coding-standard: maintained
"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { ErrorMessage, LoadingText } from "@/components/common";
import { useProfile } from "@/hooks/queries/use-account";

/**
 * Shows the customer area to the signed-in user only. A visitor who arrives goes to sign-in and comes
 * back after it; someone who signs out here goes where the sign-out sends them, such as the home page.
 */
export default function RequireSignIn({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { data: profile, isPending, isError, refetch } = useProfile();
  const wasSignedIn = useRef(false);

  useEffect(() => {
    if (profile) wasSignedIn.current = true;
    if (profile || isPending || isError || wasSignedIn.current) return;
    const next = window.location.pathname + window.location.search;
    router.replace(`/sign-in?${new URLSearchParams({ next })}`);
  }, [profile, isPending, isError, router]);

  if (profile) return children;
  if (isError) return <ErrorMessage retry={() => refetch()} />;
  return <LoadingText>Loading your account</LoadingText>;
}
