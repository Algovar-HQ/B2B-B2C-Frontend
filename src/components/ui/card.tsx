import type { ComponentProps } from "react";
import { Paragraph, Title, type ParagraphProps, type TitleProps } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

export type CardProps = ComponentProps<"div">;

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      data-slot="card"
      className={cn(
        "min-w-0 rounded-surface border border-border bg-card text-card-foreground shadow-surface",
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn("flex flex-col gap-1 p-5 pb-0", className)}
      {...props}
    />
  );
}

export function CardTitle(props: Omit<TitleProps, "level">) {
  return <Title level={3} data-slot="card-title" {...props} />;
}

export function CardDescription(props: ParagraphProps) {
  return <Paragraph tone="muted" data-slot="card-description" {...props} />;
}

export function CardContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("min-w-0 p-5", className)}
      {...props}
    />
  );
}

export function CardFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center gap-3 px-5 pb-5 pt-0", className)}
      {...props}
    />
  );
}

export default Card;
