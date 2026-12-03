// coding-standard: maintained
"use client";

import { CircleAlert, CircleCheck, X } from "lucide-react";
import { Toast as ToastPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { OverlayTrigger } from "./overlay-trigger";
import { Title } from "./typography";

export const ToastProvider = ToastPrimitive.Provider;
export const ToastAction = ToastPrimitive.Action;

export function ToastViewport() {
  return (
    <ToastPrimitive.Viewport className="fixed top-0 right-0 z-toast flex w-full max-w-sm flex-col gap-2 p-4 outline-none lg:top-(--layout-header-height)" />
  );
}

type ToastProps = Omit<ComponentProps<typeof ToastPrimitive.Root>, "title"> & {
  tone: "success" | "error";
  title: string;
};

/** Panel with an icon, the message and a close button. */
export function Toast({ tone, title, children, ...props }: ToastProps) {
  const Icon = tone === "error" ? CircleAlert : CircleCheck;

  return (
    <ToastPrimitive.Root
      className={cn(
        "flex items-start gap-3 rounded-surface border bg-surface py-1 pl-3 text-foreground shadow-overlay duration-base animate-in fade-in-0 slide-in-from-top-2",
        tone === "error" ? "border-destructive" : "border-success",
      )}
      {...props}
    >
      <Icon
        aria-hidden="true"
        className={cn(
          "my-3 size-5 shrink-0",
          tone === "error" ? "text-destructive" : "text-success",
        )}
      />
      <div className="min-w-0 flex-1 py-3 text-sm">
        <ToastPrimitive.Title asChild>
          <Title level={5} as="p">{title}</Title>
        </ToastPrimitive.Title>
        {children}
      </div>
      <ToastPrimitive.Close asChild>
        <OverlayTrigger icon={<X aria-hidden="true" className="size-4" />}>
          Close notification
        </OverlayTrigger>
      </ToastPrimitive.Close>
    </ToastPrimitive.Root>
  );
}
