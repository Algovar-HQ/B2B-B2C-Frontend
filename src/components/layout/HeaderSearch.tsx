// coding-standard: maintained
"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { landingPaths } from "@/lib/navigation";
import { cn } from "@/lib/utils";

/** On landing pages the header search settles in once the nav becomes sticky on scroll. */
export default function HeaderSearch({ children }: { children: ReactNode }) {
  const isLanding = landingPaths.includes(usePathname());
  const containerRef = useRef<HTMLDivElement>(null);
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    if (!isLanding) return;

    const update = () => {
      const header = containerRef.current?.closest("header");
      if (!header) {
        setSticky(window.scrollY > 0);
        return;
      }
      const { top } = header.getBoundingClientRect();
      setSticky(top <= 0 && window.scrollY > 0);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isLanding]);

  const hidden = isLanding && !sticky;

  return (
    <div
      ref={containerRef}
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
      className={cn(
        "order-last w-full lg:order-none lg:w-132 lg:min-w-0 lg:flex-initial",
        isLanding && "hidden lg:block",
        hidden
          ? "lg:pointer-events-none lg:-translate-y-2 lg:scale-[0.98] lg:opacity-0 lg:transition-none"
          : isLanding &&
              "lg:translate-y-0 lg:scale-100 lg:opacity-100 lg:transition-[opacity,transform] lg:duration-slow lg:ease-out lg:will-change-[opacity,transform]",
      )}
    >
      {children}
    </div>
  );
}
