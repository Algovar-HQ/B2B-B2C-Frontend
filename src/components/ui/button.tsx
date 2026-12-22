// coding-standard: maintained
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-control border border-transparent text-sm font-semibold transition-colors duration-fast ease-standard select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary-hover",
        secondary:
          "border-border bg-secondary text-secondary-foreground hover:bg-secondary-hover",
        outline:
          "border-border-strong bg-surface text-foreground hover:bg-muted",
        ghost:
          "bg-transparent text-foreground hover:bg-muted",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-accent-hover",
        link:
          "h-auto min-h-0 px-0 font-medium text-primary-text underline-offset-4 hover:underline",
        /** Create account in the header bar. */
        cta:
          "rounded-full bg-cta text-primary-foreground hover:bg-primary-hover",
        /** Main action of the cart and its dialogs (Go to cart, Check out, Confirm). */
        deep:
          "rounded-full bg-action-deep text-primary-foreground hover:bg-primary-hover",
        /** Square white button on the picture of a product card; orange on hover. */
        picture:
          "bg-surface text-foreground shadow-surface hover:bg-primary hover:text-primary-foreground",
        /** Submit of the header search, the only gradient button. */
        search:
          "rounded-full border-0 bg-(image:--surface-search-button) font-medium text-primary-foreground shadow-search-button hover:opacity-90",
      },
      size: {
        default: "min-h-11 px-5 py-2",
        sm: "min-h-9 px-3.5 py-1.5 text-xs",
        md: "min-h-9 px-6 py-1.5",
        lg: "min-h-12 px-6 py-2.5 text-base",
        icon: "size-11 p-0",
        "icon-sm": "size-9 p-0",
        "icon-xs": "size-7 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    isLoading?: boolean;
  };

/**
 * Primary interactive button primitive.
 * Solid color hierarchy constrained to the 3-color design system (no gradients).
 */
export function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  isLoading = false,
  disabled,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size, className }));

  if (asChild) {
    return (
      <Slot.Root
        data-slot="button"
        data-variant={variant}
        data-size={size}
        className={classes}
        aria-busy={isLoading || undefined}
        {...props}
      >
        {children}
      </Slot.Root>
    );
  }

  return (
    <button
      type={type}
      data-slot="button"
      data-variant={variant}
      data-size={size}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={classes}
      {...props}
    >
      {isLoading && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}

export default Button;
