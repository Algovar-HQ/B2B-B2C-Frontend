// coding-standard: maintained
"use client";

import { useEffect } from "react";
import { HISTORY_COOKIE, parseHistory } from "@/lib/historyCookie";

const MAX_VIEWED = 20;
const YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

/** Remembers the product for the browsing history, on this device only. */
export default function HistoryRecorder({ slug }: { slug: string }) {
  useEffect(() => {
    const value = document.cookie
      .split("; ")
      .find((cookie) => cookie.startsWith(`${HISTORY_COOKIE}=`))
      ?.slice(HISTORY_COOKIE.length + 1);
    const viewed = [slug, ...parseHistory(value).filter((item) => item !== slug)].slice(0, MAX_VIEWED);
    document.cookie = `${HISTORY_COOKIE}=${viewed.join(",")}; path=/; max-age=${YEAR_IN_SECONDS}; samesite=lax`;
  }, [slug]);

  return null;
}
