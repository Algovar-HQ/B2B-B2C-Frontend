// coding-standard: maintained
"use client";

import { Toast, ToastAction, ToastProvider, ToastViewport } from "@/components/ui/toast";
import { TextLink } from "@/components/ui/typography";
import { removeToast, useToastStore } from "@/stores/toast.store";

/** Shows the notifications of the whole site. `QueryProvider` renders it and fills the store. */
export default function Toaster() {
  const toasts = useToastStore((state) => state.toasts);

  return (
    <ToastProvider>
      {toasts.map(({ id, tone, title, link }) => (
        <Toast
          key={id}
          tone={tone}
          title={title}
          duration={tone === "error" ? 10_000 : 5_000}
          onOpenChange={() => removeToast(id)}
        >
          {link && (
            <ToastAction asChild altText={link.label}>
              <TextLink href={link.href}>{link.label}</TextLink>
            </ToastAction>
          )}
        </Toast>
      ))}
      <ToastViewport />
    </ToastProvider>
  );
}
