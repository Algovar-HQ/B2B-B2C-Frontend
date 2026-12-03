// coding-standard: maintained
import Link from "next/link";

type AuthLinkProps = {
  question?: string;
  label: string;
  href: string;
};

/** Link to another auth page, with an optional question before it. */
export default function AuthLink({ question, label, href }: AuthLinkProps) {
  return (
    <p className="text-sm text-muted-foreground">
      {question}{" "}
      <Link
        href={href}
        className="font-medium text-primary-text hover:underline focus-visible:outline-2 focus-visible:outline-ring"
      >
        {label}
      </Link>
    </p>
  );
}
