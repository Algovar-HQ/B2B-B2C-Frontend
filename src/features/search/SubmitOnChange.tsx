// coding-standard: maintained
"use client";

import { useEffect, useRef } from "react";
import { Input } from "@/components/ui";

/** Sends its form as soon as a box or a round button of it changes, as the side filters of the reference site do. */
export default function SubmitOnChange() {
  const marker = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const form = marker.current?.form;
    if (!form) return;
    const submit = (event: Event) => {
      const { type } = event.target as HTMLInputElement;
      if (type === "checkbox" || type === "radio") form.requestSubmit();
    };
    form.addEventListener("change", submit);
    return () => form.removeEventListener("change", submit);
  }, []);

  return <Input ref={marker} type="hidden" />;
}
