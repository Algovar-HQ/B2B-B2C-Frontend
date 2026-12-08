// coding-standard: maintained
"use client";

import { Check, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Popover } from "@/components/common";
import { Button, Legend, Text } from "@/components/ui";
import { useChangeCartOptions } from "@/hooks/queries/use-cart";
import { cn, sanitize } from "@/lib/utils";
import type { ProductDetail } from "@/types/product";

type VariationPickerProps = {
  lineKey: string;
  options?: ProductDetail["options"];
  images?: ProductDetail["images"];
  /** The chosen values, in the order of `options`. */
  chosen?: string[];
  text?: { changeOptions?: string; confirm?: string; cancel?: string };
};

/** The chosen options of a cart line. A click opens them as tags to choose others, as in the cart of the reference site. */
export default function VariationPicker({ lineKey, options, images, chosen, text }: VariationPickerProps) {
  const groups = sanitize(options, "array");
  const current = sanitize(chosen, "array");
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState(current);
  const { mutateAsync, isPending } = useChangeCartOptions();
  if (groups.length === 0) return null;

  const summary = groups.map((group, index) => `${group?.name}: ${current[index]}`).join("; ");

  async function confirm() {
    // A failure shows as a notification; the picker stays open.
    await mutateAsync({ key: lineKey, options: values }).then(() => setOpen(false)).catch(() => {});
  }

  return (
    <Popover
      title={text?.changeOptions ?? ""}
      hideTitle
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setValues(current);
      }}
      className="w-100 rounded-xs border-border-strong p-3 shadow-none"
      triggerClassName="min-h-0 w-35 gap-1 rounded-control py-0.5 text-left leading-4.5 text-foreground hover:bg-border hover:no-underline"
      triggerLabel={
        <>
          <span className="line-clamp-2 min-w-0 flex-1">{summary}</span>
          <ChevronRight aria-hidden="true" className="size-4 shrink-0" />
        </>
      }
    >
      {groups.map((group, groupIndex) => (
        <fieldset key={group?.name}>
          <Legend className="py-2 font-normal">{group?.name}</Legend>
          <div className="flex flex-wrap gap-3 pb-3">
            {sanitize(group?.values, "array").map((value) => {
              const image = sanitize(images, "array").find((item) => item?.option === value);
              const selected = values[groupIndex] === value;
              return (
                <Button
                  key={value}
                  variant="ghost"
                  aria-pressed={selected}
                  aria-label={image ? value : undefined}
                  onClick={() => setValues(values.map((item, index) => (index === groupIndex ? value : item)))}
                  className={cn(
                    "relative h-6 min-h-0 overflow-hidden p-0 leading-6 font-normal",
                    image ? "w-6.5" : "px-3",
                    selected ? "bg-primary-subtle text-cta hover:bg-primary-subtle" : "bg-muted text-muted-foreground",
                  )}
                >
                  {image ? <Image src={image.src} alt="" width={26} height={26} className="size-6.5 object-cover" /> : value}
                  {selected && (
                    <Text className="absolute right-0 bottom-0 flex size-3 items-end justify-end bg-cta text-primary-foreground [clip-path:polygon(100%_0,100%_100%,0_100%)]">
                      <Check aria-hidden="true" className="size-1.5" />
                    </Text>
                  )}
                </Button>
              );
            })}
          </div>
        </fieldset>
      ))}
      <div className="flex gap-2 border-t border-border-strong pt-3">
        <Button variant="deep" disabled={isPending} onClick={confirm} className="min-h-7 px-6 py-0 font-bold">
          {text?.confirm}
        </Button>
        <Button
          variant="outline"
          disabled={isPending}
          onClick={() => setOpen(false)}
          className="min-h-7 rounded-full px-6 py-0 font-normal"
        >
          {text?.cancel}
        </Button>
      </div>
    </Popover>
  );
}
