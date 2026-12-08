// coding-standard: maintained
"use client";

import { useRouter } from "next/navigation";
import { nextPath } from "@/lib/nextPath";

const authPaths = ["/sign-in", "/register"];

/**
 * What happens once the session cookies are set: from a sign-in or register page, on to `?next=` or the
 * account. In a dialog over another page nothing more: Next.js renders that page again after a cookie changes.
 */
export function useAfterSignIn() {
  const router = useRouter();

  return () => {
    const { pathname, search } = window.location;
    if (!authPaths.some((path) => pathname.startsWith(path))) return;
    router.replace(nextPath(new URLSearchParams(search).get("next")) ?? "/account");
  };
}
