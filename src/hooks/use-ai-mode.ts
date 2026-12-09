// coding-standard: maintained
"use client";

import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useProfile } from "@/hooks/queries/use-account";
import { ActionError } from "@/lib/callAction";
import type { FormResult } from "@/types/form";

/**
 * What an action of AI Mode does: a visitor is asked to sign in in a dialog, a signed-in user gets a
 * notification that no AI service is connected yet.
 */
export function useAiModeAction() {
  const { data: profile } = useProfile();
  const [signInOpen, setSignInOpen] = useState(false);
  // The dialog closes once its sign-in worked, and stays closed after a later sign-out.
  if (profile && signInOpen) setSignInOpen(false);
  const unavailable = useMutation<FormResult, Error, void>({
    mutationFn: async () => {
      throw new ActionError({ error: "AI Mode is not available yet." });
    },
  });

  return {
    act: () => (profile ? unavailable.mutate() : setSignInOpen(true)),
    signInOpen,
    setSignInOpen,
  };
}
