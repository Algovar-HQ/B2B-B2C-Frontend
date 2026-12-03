// coding-standard: maintained
"use client";

import { useMutation } from "@tanstack/react-query";
import { sendChatMessage } from "@/lib/actions/chat";
import { callAction } from "@/lib/callAction";

export const useSendChatMessage = () => useMutation({ mutationFn: callAction(sendChatMessage) });
