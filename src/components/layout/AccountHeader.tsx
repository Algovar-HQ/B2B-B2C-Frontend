// coding-standard: maintained
import Link from "next/link";
import HeaderActions from "./HeaderActions";
import Logo from "./Logo";

/** Gray bar of the customer area, as on the reference site: logo, the name of the area, then the header icons. */
export default function AccountHeader() {
  return (
    <header className="sticky top-0 z-sticky bg-sidebar print:hidden">
      <div className="flex h-15 items-center px-4 lg:px-10">
        <Logo compact />
        <Link
          href="/account"
          className="ml-4 border-l border-border pl-4 text-base leading-5.5 font-semibold focus-visible:outline-2 focus-visible:outline-ring"
        >
          My account
        </Link>
        <HeaderActions account />
      </div>
    </header>
  );
}
