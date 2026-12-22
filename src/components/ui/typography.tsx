// coding-standard: maintained
import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ComponentProps, ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

const titleVariants = cva("font-semibold text-foreground", {
  variants: {
    level: {
      1: "text-2xl",
      2: "text-xl",
      3: "text-lg",
      4: "text-base",
      5: "text-sm",
    },
  },
});

const textVariants = cva("", {
  variants: {
    size: {
      /** Large prices only. */
      xl: "text-xl",
      /** Product card prices. */
      base: "text-base",
      sm: "text-sm",
      xs: "text-xs",
    },
    tone: {
      muted: "text-muted-foreground",
      subtle: "text-subtle",
      accent: "text-accent-foreground",
      primary: "text-primary-text",
    },
    strong: {
      true: "font-semibold",
    },
  },
});

type TextVariants = VariantProps<typeof textVariants>;

export type TitleProps = ComponentPropsWithoutRef<"h1"> & {
  /** The look: 1 page, 2 section, 3 card or dialog, 4 panel, 5 small list. */
  level: 1 | 2 | 3 | 4 | 5;
  /** The tag, when the order of headings on the page needs another one than `h{level}`. */
  as?: "h1" | "h2" | "h3" | "legend" | "summary" | "p" | "span";
};

export function Title({ level, as, className, ...props }: TitleProps) {
  const Tag = as ?? (`h${level}` as const);
  return <Tag data-slot="title" className={cn(titleVariants({ level, className }))} {...props} />;
}

export type ParagraphProps = ComponentProps<"p"> & TextVariants;

export function Paragraph({ size = "sm", tone, strong, className, ...props }: ParagraphProps) {
  return (
    <p
      data-slot="paragraph"
      className={cn(textVariants({ size, tone, strong, className }))}
      {...props}
    />
  );
}

/** Text inside a line or a description list. Takes what is not set from its parent. */
export function Text({
  as: Tag = "span",
  size,
  tone,
  strong,
  className,
  ...props
}: ComponentPropsWithoutRef<"span"> & TextVariants & { as?: "span" | "dt" | "dd" }) {
  return (
    <Tag
      data-slot="text"
      className={cn(textVariants({ size, tone, strong, className }))}
      {...props}
    />
  );
}

/** Link in or next to text. Takes its size from the parent when not set. */
export function TextLink({
  size,
  className,
  ...props
}: ComponentProps<typeof Link> & Pick<TextVariants, "size">) {
  return (
    <Link
      data-slot="text-link"
      className={cn(
        "font-medium text-primary-text hover:underline focus-visible:outline-2 focus-visible:outline-ring",
        textVariants({ size, className }),
      )}
      {...props}
    />
  );
}
