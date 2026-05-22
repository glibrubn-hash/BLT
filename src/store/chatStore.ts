import { create } from "zustand";

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  content?: string;
  type: "text" | "image" | "video" | "audio" | "file";
  createdAt: string;
  editedAt?: string;
  deletedAt?: string;
  reactions: Record<string, string[]>;
  replyToId?: string;
}

export interface Chat {
  id: string;
  type: "private" | "group" | "channel";
  name?: string;
  description?: string;
  avatar?: string;
  lastMessageAt?: string;
  createdAt: string;
  unreadCount: number;
}

interface ChatState {
  chats: Chat[];
  currentChat: Chat | null;
  messages: Message[];
  isLoadingMessages: boolean;
  typingUsers: Record<string, boolean>;

  setChats: (chats: Chat[]) => void;
  setCurrentChat: (chat: Chat | null) => void;
  addChat: (chat: Chat) => void;
  updateChat: (chatId: string, updates: Partial<Chat>) => void;
  removeChat: (chatId: string) => void;

  setMessages: (messages: Message[]) => void;
  addMessage: (message: Message) => void;
  updateMessage: (messageId: string, updates: Partial<Message>) => void;
  deleteMessage: (messageId: string) => void;
  setLoadingMessages: (loading: boolean) => void;

  setTypingUsers: (users: Record<string, boolean>) => void;
  addTypingUser: (userId: string) => void;
  removeTypingUser: (userId: string) => void;

  clearChat: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  chats: [],
  currentChat: null,
  messages: [],
  isLoadingMessages: false,
  typingUsers: {},

  setChats: (chats) => set({ chats }),
  setCurrentChat: (chat) => set({ currentChat: chat }),
  addChat: (chat) =>
    set((state) => ({ chats: [chat, ...state.chats] })),
  updateChat: (chatId, updates) =>
    set((state) => ({
      chats: state.chats.map((c) =>
        c.id === chatId ? { ...c, ...updates } : c
      ),
      currentChat:
        state.currentChat?.id === chatId
          ? { ...state.currentChat, ...updates }
          : state.currentChat,
    })),
  removeChat: (chatId) =>
    set((state) => ({
      chats: state.chats.filter((c) => c.id !== chatId),
      currentChat:
        state.currentChat?.id === chatId ? null : state.currentChat,
    })),

  setMessages: (messages) => set({ messages }),
  addMessage: (message) =>
    set((state) => ({ messages: [...state.messages, message] })),
  updateMessage: (messageId, updates) =>
    set((state) => ({
      messages: state.messages.map((m) =>
        m.id === messageId ? { ...m, ...updates } : m
      ),
    })),
  deleteMessage: (messageId) =>
    set((state) => ({
      messages: state.messages.map((m) =>
        m.id === messageId ? { ...m, deletedAt: new Date().toISOString() } : m
      ),
    })),
  setLoadingMessages: (loading) => set({ isLoadingMessages: loading }),

  setTypingUsers: (users) => set({ typingUsers: users }),
  addTypingUser: (userId) =>
    set((state) => ({
      typingUsers: { ...state.typingUsers, [userId]: true },
    })),
  removeTypingUser: (userId) =>
    set((state) => ({
      typingUsers: Object.fromEntries(
        Object.entries(state.typingUsers).filter(([id]) => id !== userId)
      ),
    })),

  clearChat: () =>
    set({ currentChat: null, messages: [], typingUsers: {} }),
}));
