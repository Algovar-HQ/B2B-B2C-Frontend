// coding-standard: maintained
import { create } from "zustand";
import type { ChatContact, ChatMessage, ChatMessageBody, ChatProduct } from "@/types/chat";

type ChatState = {
  open: boolean;
  /** Slug of the open conversation. Without it the list shows alone on a phone. */
  active?: string;
  /** Contacts written to from a page on this visit, the latest first. */
  recent: ChatContact[];
  /** The product above the message box of each conversation, until it is sent or removed. */
  products: Record<string, ChatProduct | undefined>;
  /** What the buyer wrote on this visit, per conversation. Nothing delivers it yet. */
  written: Record<string, ChatMessage[]>;
  read: string[];
  pinned: string[];
  muted: string[];
  deleted: string[];
  blocked: string[];
  translation: { received: boolean; sent: boolean };
};

/** The chat window: what is open and what the buyer did in it on this visit. Server data stays out. */
export const useChatStore = create<ChatState>(() => ({
  open: false,
  recent: [],
  products: {},
  written: {},
  read: [],
  pinned: [],
  muted: [],
  deleted: [],
  blocked: [],
  translation: { received: false, sent: false },
}));

/** Numbers the messages written here. `crypto.randomUUID` is missing on a phone that opens the dev server over http. */
let lastId = 0;

const added = (list: string[], slug: string) => (list.includes(slug) ? list : [...list, slug]);

const toggled = (list: string[], slug: string) =>
  list.includes(slug) ? list.filter((item) => item !== slug) : [...list, slug];

/** Opens the window, at the conversation with `contact` when given, with `product` above the box. */
export function openChat(contact?: ChatContact, product?: ChatProduct) {
  useChatStore.setState((state) => {
    if (!contact) return { open: true };
    return {
      open: true,
      active: contact.slug,
      recent: [contact, ...state.recent.filter(({ slug }) => slug !== contact.slug)],
      products: product ? { ...state.products, [contact.slug]: product } : state.products,
      read: added(state.read, contact.slug),
      deleted: state.deleted.filter((slug) => slug !== contact.slug),
    };
  });
}

export const closeChat = () => useChatStore.setState({ open: false });

export function selectConversation(slug?: string) {
  useChatStore.setState((state) => ({ active: slug, read: slug ? added(state.read, slug) : state.read }));
}

export function removeChatProduct(slug: string) {
  useChatStore.setState((state) => ({ products: { ...state.products, [slug]: undefined } }));
}

/** Adds what the buyer wrote. A waiting product goes first, as a card. */
export function writeChatMessages(slug: string, messages: ChatMessageBody[]) {
  useChatStore.setState((state) => {
    const product = state.products[slug];
    const parts: ChatMessageBody[] = product ? [{ kind: "product", product }, ...messages] : messages;
    const date = new Date().toISOString();
    const added = parts.map(
      (part): ChatMessage => ({ ...part, id: `written-${++lastId}`, from: "buyer", date, delivered: false }),
    );
    return {
      written: { ...state.written, [slug]: [...(state.written[slug] ?? []), ...added] },
      products: { ...state.products, [slug]: undefined },
    };
  });
}

export const togglePinned = (slug: string) =>
  useChatStore.setState((state) => ({ pinned: toggled(state.pinned, slug) }));
export const toggleMuted = (slug: string) =>
  useChatStore.setState((state) => ({ muted: toggled(state.muted, slug) }));
export const toggleBlocked = (slug: string) =>
  useChatStore.setState((state) => ({ blocked: toggled(state.blocked, slug) }));

/** Hides the conversation for this visit; writing to the contact again brings it back. */
export function deleteConversation(slug: string) {
  useChatStore.setState((state) => ({
    deleted: added(state.deleted, slug),
    active: state.active === slug ? undefined : state.active,
  }));
}

/**
 * Forgets what the buyer did in the window when a session starts or ends, so the next account sees none of it. The open
 * conversation stays: signing in from the chat continues it.
 */
export function forgetChat() {
  // Frees the pictures chosen on this visit.
  for (const message of Object.values(useChatStore.getState().written).flat()) {
    if (message.kind === "image") URL.revokeObjectURL(message.src);
  }
  useChatStore.setState((state) => ({
    recent: state.recent.filter(({ slug }) => slug === state.active),
    products: state.active ? { [state.active]: state.products[state.active] } : {},
    written: {},
    read: [],
    pinned: [],
    muted: [],
    deleted: [],
    blocked: [],
    translation: { received: false, sent: false },
  }));
}

export const saveChatTranslation = (translation: ChatState["translation"]) =>
  useChatStore.setState({ translation });
