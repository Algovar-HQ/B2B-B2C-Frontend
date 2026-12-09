// coding-standard: maintained
"use client";

import { FolderOpen, IdCard, ImageIcon, MapPinned, PhoneCall } from "lucide-react";
import { useRef, type ChangeEvent, type ReactNode } from "react";
import { Tooltip } from "@/components/common";
import { Button, Input } from "@/components/ui";
import { useProfile } from "@/hooks/queries/use-account";
import { useBusiness } from "@/hooks/queries/use-business-account";
import { useUnavailableChatTool } from "@/hooks/use-chat";
import { writeChatMessages } from "@/stores/chat.store";
import type { ChatContact } from "@/types/chat";
import EmojiPicker from "./EmojiPicker";
import TranslationSettings from "./TranslationSettings";
import { chatToolClassName } from "./chatToolClassName";

function Tool({ label, icon, onClick }: { label: string; icon: ReactNode; onClick: () => void }) {
  return (
    <Tooltip content={label}>
      <Button variant="ghost" size="icon-sm" aria-label={label} onClick={onClick} className={chatToolClassName}>
        {icon}
      </Button>
    </Tooltip>
  );
}

/**
 * The tools above the message box, as on alibaba.com: emoji, a picture, a file, a call, the business card, the address card
 * and translation. Pictures, files and the card go into the thread at once; calls and address cards need a service.
 */
export default function ChatToolbar({ contact }: { contact: ChatContact }) {
  const pictures = useRef<HTMLInputElement>(null);
  const files = useRef<HTMLInputElement>(null);
  const unavailable = useUnavailableChatTool();
  const { data: profile } = useProfile();
  const { business } = useBusiness();

  function attach(event: ChangeEvent<HTMLInputElement>, kind: "image" | "file") {
    const chosen = [...(event.target.files ?? [])];
    writeChatMessages(
      contact.slug,
      chosen.map((file) =>
        kind === "image"
          ? { kind, src: URL.createObjectURL(file), name: file.name }
          : { kind, name: file.name, size: file.size },
      ),
    );
    // The same file can be chosen again.
    event.target.value = "";
  }

  return (
    <div role="toolbar" aria-label="Message tools" className="flex items-center gap-1 px-3 py-1.5">
      <EmojiPicker />
      <Tool label="Picture" icon={<ImageIcon aria-hidden="true" className="size-5" />} onClick={() => pictures.current?.click()} />
      <Input ref={pictures} type="file" accept="image/*" multiple hidden onChange={(event) => attach(event, "image")} />
      <Tool label="File" icon={<FolderOpen aria-hidden="true" className="size-5" />} onClick={() => files.current?.click()} />
      <Input ref={files} type="file" multiple hidden onChange={(event) => attach(event, "file")} />
      <Tool
        label="Voice or video call"
        icon={<PhoneCall aria-hidden="true" className="size-5" />}
        onClick={() => unavailable.mutate("Voice and video calls")}
      />
      <Tool
        label="Business card"
        icon={<IdCard aria-hidden="true" className="size-5" />}
        onClick={() =>
          writeChatMessages(contact.slug, [
            {
              kind: "card",
              card: {
                name: profile?.fullName ?? "",
                email: profile?.email ?? "",
                phone: profile?.phone || undefined,
                company: business?.displayName || business?.legalName || undefined,
              },
            },
          ])
        }
      />
      <Tool
        label="Address card"
        icon={<MapPinned aria-hidden="true" className="size-5" />}
        onClick={() => unavailable.mutate("Address cards")}
      />
      <TranslationSettings />
    </div>
  );
}
