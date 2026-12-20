// coding-standard: maintained
"use client";

import { Fragment, useSyncExternalStore } from "react";
import { Text } from "@/components/ui";

const DAY_SECONDS = 24 * 60 * 60;

function everySecond(update: () => void) {
  const timer = window.setInterval(update, 1000);
  return () => window.clearInterval(timer);
}

/** Seconds until midnight UTC, when the sale starts again. Placeholder: the API will send the end of the sale. */
const secondsLeft = () => DAY_SECONDS - 1 - (Math.floor(Date.now() / 1000) % DAY_SECONDS);

/** Time left in the flash sale. Zeros until the browser takes over: the server does not know when the page is read. */
export default function Countdown() {
  const left = useSyncExternalStore(everySecond, secondsLeft, () => 0);
  const units = [
    { label: "Days", value: Math.floor(left / DAY_SECONDS) },
    { label: "Hrs", value: Math.floor(left / 3600) % 24 },
    { label: "Min", value: Math.floor(left / 60) % 60 },
    { label: "Sec", value: left % 60 },
  ];

  return (
    <div role="timer" className="flex gap-1.5">
      {units.map(({ label, value }, index) => (
        <Fragment key={label}>
          {index > 0 && <Text aria-hidden="true" strong className="leading-8 text-accent-solid">:</Text>}
          {/* The label takes its color from here: `cn` would drop it next to `text-fine`. */}
          <span className="flex flex-col items-center gap-1 text-muted-foreground">
            <Text size="sm" className="flex h-8 w-9 items-center justify-center rounded-control bg-surface-inverse font-bold text-background tabular-nums">
              {String(value).padStart(2, "0")}
            </Text>
            <Text className="text-fine leading-none">{label}</Text>
          </span>
        </Fragment>
      ))}
    </div>
  );
}
