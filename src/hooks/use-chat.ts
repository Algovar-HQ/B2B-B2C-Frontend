// coding-standard: maintained
"use client";

import { useMutation } from "@tanstack/react-query";
import { sendChatMessage } from "@/lib/actions/chat";
import { ActionError, callAction } from "@/lib/callAction";
import type { ChatDetails, ChatTranslationDetails } from "@/schemas/chat.schema";
import { saveChatTranslation, writeChatMessages } from "@/stores/chat.store";
import type { FormResult } from "@/types/form";

export const useSendChatMessage = () => useMutation({ mutationFn: callAction(sendChatMessage) });

/** Adds the message to the conversation of the chat window. The thread marks it as not delivered. */
export const useWriteChatMessage = (slug: string) =>
  useMutation<FormResult, Error, ChatDetails>({
    mutationFn: async ({ message }) => {
      writeChatMessages(slug, [{ kind: "text", text: message.trim() }]);
      return {};
    },
  });

/** A tool of the chat window that no service backs yet, such as calls: the notification says so. */
export const useUnavailableChatTool = () =>
  useMutation<FormResult, Error, string>({
    mutationFn: async (tool) => {
      throw new ActionError({ error: `${tool} are not available yet.` });
    },
  });

export const useSaveChatTranslation = () =>
  useMutation<FormResult, Error, ChatTranslationDetails>({
    mutationFn: async (translation) => {
      saveChatTranslation(translation);
      return { message: "Translation settings saved. Messages are translated once the service is connected." };
    },
  });
