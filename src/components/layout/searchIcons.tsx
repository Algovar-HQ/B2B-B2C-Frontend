// coding-standard: maintained
// Our own icons of the search box: thin dark lines on a light warm fill with an orange touch, in the style of the reference site.
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const lineProps = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Image Search: a camera with an orange mark at the top. */
export function ImageSearchIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <rect x="3.5" y="7" width="17" height="12.5" rx="1" {...lineProps} className="fill-primary-subtle" />
      <path d="M13.5 4h6" {...lineProps} strokeLinecap="butt" className="stroke-primary" />
      <circle cx="11" cy="13.5" r="3.2" {...lineProps} />
      <circle cx="17.5" cy="10" r="0.9" fill="currentColor" />
    </svg>
  );
}

/** Search with File: a page with a list, its lines orange. */
export function FileSearchIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path d="M5 3h9.5L19 7.5V21H5z" {...lineProps} className="fill-primary-subtle" />
      <path d="M14.5 3v4.5H19" {...lineProps} />
      <circle cx="8.5" cy="12" r="0.9" fill="currentColor" />
      <circle cx="8.5" cy="16.5" r="0.9" fill="currentColor" />
      <path d="M11 12h4.5M11 16.5h4.5" {...lineProps} className="stroke-primary" />
    </svg>
  );
}

/** Search button: a magnifier with a small spark. */
export function SearchSparkIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path d="M17 10.5A6.5 6.5 0 1 1 10.5 4" {...lineProps} strokeWidth={2} />
      <path d="m15.5 15.5 4.5 4.5" {...lineProps} strokeWidth={2} />
      <path d="M17.5 2.5 18.3 4.7 20.5 5.5 18.3 6.3 17.5 8.5 16.7 6.3 14.5 5.5 16.7 4.7z" fill="currentColor" />
    </svg>
  );
}
