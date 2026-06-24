import type { ChatMessage } from "@hub-agr/types";

interface Props {
  message: ChatMessage;
  isStreaming?: boolean;
}

function getTime() {
  return new Date().toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function MessageBubble({ message, isStreaming }: Props) {
  const isUser = message.role === "user";

  return (
    <div className={`ch-bubble ch-bubble--${isUser ? "user" : "assistant"}`}>
      {!isUser && (
        <div className="ch-bubble__avatar" aria-hidden="true">
          A
        </div>
      )}
      <div className="ch-bubble__body">
        <div className="ch-bubble__content">
          <p className="ch-bubble__text">
            {message.content}
            {isStreaming && !isUser && (
              <span className="ch-bubble__cursor" aria-hidden="true" />
            )}
          </p>
        </div>
        <span className="ch-bubble__time">{getTime()}</span>
      </div>
    </div>
  );
}
