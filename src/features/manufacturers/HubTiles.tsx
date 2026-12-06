// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export type HubTile = {
  label: string;
  image: string;
  imageAlt: string;
  href: string;
  /** Logo in a small circle at the bottom left of the picture. */
  avatar?: string;
};

type HubTilesProps = {
  tiles: HubTile[];
  square?: boolean;
  /** Small red mark at the top left of every picture, such as "LIVE". */
  badge?: string;
};

/** Two pictures a row, each with a gray label below, as in the cards below the greeting. */
export default function HubTiles({ tiles, square = false, badge }: HubTilesProps) {
  return (
    <ul className="mt-4 grid grid-cols-2 gap-3">
      {tiles.map(({ label, image, imageAlt, href, avatar }) => (
        <li key={href}>
          <Link href={href} className="group block text-center focus-visible:outline-2 focus-visible:outline-ring">
            <span className={cn("relative block overflow-hidden rounded-md bg-media", square ? "aspect-square" : "aspect-[122/105]")}>
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="130px"
                className="object-cover transition-transform duration-fast group-hover:scale-105"
              />
              {badge && (
                <span className="absolute top-1.5 left-1.5 flex items-center gap-1 rounded-sm bg-accent-solid px-1.5 text-xs leading-4.5 font-bold text-primary-foreground">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-primary-foreground" />
                  {badge}
                </span>
              )}
              {avatar && (
                <Image
                  src={avatar}
                  alt=""
                  width={28}
                  height={28}
                  className="absolute bottom-1.5 left-1.5 size-7 rounded-full border-2 border-surface bg-surface"
                />
              )}
            </span>
            <span className="mt-1 block truncate text-sm leading-4 text-muted-foreground">{label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
