// coding-standard: maintained
"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { ErrorMessage, LoadingText } from "@/components/common";
import { useProfile } from "@/hooks/queries/use-account";

/**
 * Shows the customer area to the signed-in user only. A visitor who arrives goes to sign-in and comes
 * back after it; when the session ends here, such as by signing out, the home page opens.
 */
export default function RequireSignIn({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { data: profile, isPending, isError, refetch } = useProfile();
  const wasSignedIn = useRef(false);

  // Next keeps this layout while another page shows: the next visit starts as a new one.
  useEffect(
    () => () => {
      wasSignedIn.current = false;
    },
    [],
  );

  useEffect(() => {
    if (profile) wasSignedIn.current = true;
    if (profile || isPending || isError) return;
    if (wasSignedIn.current) {
      router.replace("/");
      return;
    }
    const next = window.location.pathname + window.location.search;
    router.replace(`/sign-in?${new URLSearchParams({ next })}`);
  }, [profile, isPending, isError, router]);

  if (profile) return children;
  if (isError) return <ErrorMessage retry={() => refetch()} />;
  return <LoadingText>Loading your account</LoadingText>;
}
