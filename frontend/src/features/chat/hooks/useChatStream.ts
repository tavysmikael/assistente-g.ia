import { useState, useCallback, useRef } from "react";
import { buildUrl } from "@/lib/apiClient";
import type { ChatMessage } from "@hub-agr/types";

interface UseChatStreamReturn {
  messages: ChatMessage[];
  isStreaming: boolean;
  sendMessage: (content: string) => void;
  clearMessages: () => void;
}

export function useChatStream(): UseChatStreamReturn {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);

  // Mantém sempre a versão mais recente do histórico
  const messagesRef = useRef<ChatMessage[]>([]);

  const sendMessage = useCallback(async (content: string) => {
    const userMessage: ChatMessage = {
      role: "user",
      content,
    };

    const assistantPlaceholder: ChatMessage = {
      role: "assistant",
      content: "",
    };

    // Histórico enviado para o backend
    const updatedMessages = [...messagesRef.current, userMessage];

    // Atualiza estado e ref
    setMessages((prev) => {
      const updated = [...prev, userMessage, assistantPlaceholder];

      messagesRef.current = updated;

      return updated;
    });

    setIsStreaming(true);

    try {
      const response = await fetch(buildUrl("chat/stream"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages,
        }),
      });

      if (!response.ok) {
        throw new Error(`Erro do servidor: ${response.status}`);
      }

      if (!response.body) {
        throw new Error("Resposta sem body para streaming");
      }

      const reader = response.body.getReader();

      const decoder = new TextDecoder();

      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();

        if (done) {
          break;
        }

        buffer += decoder.decode(value, {
          stream: true,
        });

        const events = buffer.split("\n\n");

        buffer = events.pop() ?? "";

        for (const event of events) {
          if (!event.startsWith("data:")) {
            continue;
          }

          try {
            const json = JSON.parse(event.replace(/^data:\s*/, ""));

            if (json.done) {
              setIsStreaming(false);
              return;
            }

            if (json.error) {
              throw new Error(json.error);
            }

            if (json.content) {
              setMessages((prev) => {
                const updated = [...prev];

                const lastIndex = updated.length - 1;

                if (lastIndex >= 0 && updated[lastIndex].role === "assistant") {
                  updated[lastIndex] = {
                    ...updated[lastIndex],
                    content: updated[lastIndex].content + json.content,
                  };
                }

                // mantém ref sincronizada
                messagesRef.current = updated;

                return updated;
              });
            }
          } catch (parseError) {
            console.error("Erro ao processar evento SSE:", parseError);
          }
        }
      }
    } catch (err) {
      console.error("Erro no streaming do chat:", err);

      setMessages((prev) => {
        const updated = [
          ...prev,
          {
            role: "assistant",
            content: "Ocorreu um erro ao processar sua solicitação.",
          },
        ];

        messagesRef.current = updated;

        return updated;
      });
    } finally {
      setIsStreaming(false);
    }
  }, []);

  const clearMessages = useCallback(() => {
    messagesRef.current = [];
    setMessages([]);
  }, []);

  return {
    messages,
    isStreaming,
    sendMessage,
    clearMessages,
  };
}
