// features/chat/context/ChatContext.tsx
import { createContext, useContext, ReactNode } from "react";
import { useChatStream } from "../hooks/useChatStream";
import type { ChatMessage } from "@hub-agr/types";

interface ChatContextValue {
  messages: ChatMessage[];
  isStreaming: boolean;
  sendMessage: (content: string) => void;
  clearMessages: () => void;
}

const ChatContext = createContext<ChatContextValue | null>(null);

export function ChatProvider({ children }: { children: ReactNode }) {
  const chat = useChatStream();

  return <ChatContext.Provider value={chat}>{children}</ChatContext.Provider>;
}

// Hook de consumo com guard — falha cedo se usado fora do Provider
export function useChat(): ChatContextValue {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChat deve ser usado dentro de <ChatProvider>");
  return ctx;
}
