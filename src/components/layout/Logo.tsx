// coding-standard: maintained
import Link from "next/link";
import { env } from "@/lib/env";

export default function Logo() {
  return (
    <Link
      href="/"
      className="text-2xl font-bold tracking-tight text-primary"
    >
      {env.NEXT_PUBLIC_APP_NAME}
    </Link>
  );
}
