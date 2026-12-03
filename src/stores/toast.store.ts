// coding-standard: maintained
import { create } from "zustand";
import type { FormResult } from "@/types/form";

type Toast = {
  id: number;
  tone: "success" | "error";
  title: string;
  link?: FormResult["link"];
};

let lastId = 0;

export const useToastStore = create<{ toasts: Toast[] }>(() => ({ toasts: [] }));

/** A repeated message replaces the old one, so it is announced again and does not pile up. */
export function addToast(toast: Omit<Toast, "id">) {
  useToastStore.setState(({ toasts }) => ({
    toasts: [...toasts.filter(({ title }) => title !== toast.title), { ...toast, id: ++lastId }],
  }));
}

export function removeToast(id: number) {
  useToastStore.setState(({ toasts }) => ({ toasts: toasts.filter((toast) => toast.id !== id) }));
}
