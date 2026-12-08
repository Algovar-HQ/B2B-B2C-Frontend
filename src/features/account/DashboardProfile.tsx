// coding-standard: maintained
import { Headset } from "lucide-react";
import Link from "next/link";
import { Paragraph, Text } from "@/components/ui";
import { sanitize } from "@/lib/utils";
import { getConversations, getCoupons, getProfile, getQuoteRequests } from "@/services/account";

const linkClassName = "hover:underline focus-visible:outline-2 focus-visible:outline-ring";

/** Who is signed in, with three figures below: unread messages, new quotes and coupons. */
export default async function DashboardProfile() {
  const [profile, conversations, requests, coupons] = await Promise.all([
    getProfile(),
    getConversations(),
    getQuoteRequests(),
    getCoupons(),
  ]);
  const name = profile?.fullName ?? "";
  const unread = sanitize(conversations, "array").filter((conversation) => conversation?.unread);
  const quoted = sanitize(requests, "array").filter((request) => request?.status === "quoted");
  const available = sanitize(coupons, "array").filter((coupon) => coupon?.status === "available");
  const figures = [
    { label: "Unread messages", href: "/account/messages", value: unread.length },
    { label: "New quotes", href: "/account/quotes", value: quoted.length },
    { label: "Coupons", href: "/account/coupons", value: available.length },
  ];

  return (
    <section className="rounded-menu-media bg-surface px-6 py-5 shadow-card">
      <div className="flex items-start gap-3">
        <Text
          aria-hidden="true"
          className="flex size-15 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-2xl font-bold text-primary-text"
        >
          {name.charAt(0)}
        </Text>
        <div className="min-w-0 flex-1 pt-2">
          <Link href="/account/settings" className={`text-xl leading-6.5 font-bold text-pick-info ${linkClassName}`}>
            {name}
          </Link>
          <Paragraph tone="muted" className="leading-4.5">
            <Link href="/account/settings" className={linkClassName}>Profile</Link>
            {" · "}
            <Link href="/account/tax" className={linkClassName}>Tax information</Link>
          </Paragraph>
        </div>
        <Link href="/help/buyer-help-center" className={`flex items-center gap-1 text-xs font-semibold ${linkClassName}`}>
          <Headset aria-hidden="true" className="size-4" />
          <span className="sr-only sm:not-sr-only">Online support</span>
        </Link>
      </div>
      <ul className="mt-5 grid grid-cols-3 divide-x divide-border">
        {figures.map(({ label, href, value }) => (
          <li key={label}>
            <Link
              href={href}
              className={`flex flex-col items-center justify-center text-center sm:h-8 sm:flex-row sm:gap-1.5 ${linkClassName}`}
            >
              <Text className="text-xl leading-6.5 font-bold">{value}</Text>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
