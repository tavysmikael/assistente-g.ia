import { useEffect, useRef } from "react";
import type { ChatMessage } from "@hub-agr/types";
import { MessageBubble } from "./MessageBubble";
import { ChatInput } from "./ChatInput";

interface Props {
  messages: ChatMessage[];
  isStreaming: boolean;
  onSend: (content: string) => void;
  compact?: boolean;
}

export function ChatWindow({ messages, isStreaming, onSend, compact }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const today = new Date().toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
  });

  return (
    <div
      className={`ch-window ${compact ? "ch-window--compact" : "ch-window--full"}`}
    >
      <div
        className="ch-window__messages"
        role="log"
        aria-live="polite"
        aria-label="Conversa com o assistente"
      >
        {messages.length === 0 ? (
          <div className="ch-window__empty">
            <p>Olá, eu sou a GGia! Como posso ajudar você?</p>
          </div>
        ) : (
          <>
            <div className="ch-window__date-divider">
              <span>{today}</span>
            </div>
            {messages.map((msg, i) => (
              <MessageBubble
                key={i}
                message={msg}
                isStreaming={
                  isStreaming &&
                  i === messages.length - 1 &&
                  msg.role === "assistant"
                }
              />
            ))}
          </>
        )}
        <div ref={bottomRef} aria-hidden="true" />
      </div>

      <div className="ch-window__footer">
        <ChatInput onSend={onSend} disabled={isStreaming} />
        {!compact && (
          <p className="ch-window__disclaimer">
            Assistente interno da AGR · respostas podem conter erros
          </p>
        )}
      </div>
    </div>
  );
}
