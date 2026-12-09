// coding-standard: maintained
"use client";

import { useEffect, useState, type ComponentProps } from "react";
import { useFormContext, type FieldValues, type Path } from "react-hook-form";
import { Button, Input } from "@/components/ui";

const WAIT_SECONDS = 60;

type CodeInputProps<Values extends FieldValues> = ComponentProps<"input"> & {
  send: (values: Values) => Promise<unknown>;
  sendTo?: Path<Values>[];
  sent?: boolean;
};

/** The control of a `code` field: the code, and a button that sends it. */
export default function CodeInput<Values extends FieldValues>({
  send,
  sendTo,
  sent = false,
  ...control
}: CodeInputProps<Values>) {
  const form = useFormContext<Values>();
  const [wasSent, setWasSent] = useState(sent);
  const [secondsLeft, setSecondsLeft] = useState(sent ? WAIT_SECONDS : 0);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!secondsLeft) return;
    const timer = setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  async function sendCode() {
    if (sendTo && !(await form.trigger(sendTo, { shouldFocus: true }))) return;
    setSending(true);
    try {
      await send(form.getValues());
      setWasSent(true);
      setSecondsLeft(WAIT_SECONDS);
    } catch {
      // `QueryProvider` shows the error.
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="flex max-w-md flex-wrap gap-2">
      <Input
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        className="min-w-32 flex-1 font-mono tabular-nums"
        {...control}
      />
      <Button
        variant="secondary"
        isLoading={sending}
        disabled={secondsLeft > 0}
        onClick={sendCode}
      >
        {secondsLeft ? `Send again in ${secondsLeft}s` : wasSent ? "Send again" : "Send code"}
      </Button>
    </div>
  );
}
