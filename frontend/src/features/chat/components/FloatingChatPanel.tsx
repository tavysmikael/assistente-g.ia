import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { useChat } from "../context/ChatContext";
import { ChatWindow } from "./ChatWindow";
import "../styles/chat.css";

interface Props {
  onClose: () => void;
}

export function FloatingChatPanel({ onClose }: Props) {
  const { messages, isStreaming, sendMessage } = useChat();
  const navigate = useNavigate();

  function handleExpand() {
    onClose();
    navigate("/chat");
  }

  const panel = (
    <div
      className="ch-panel"
      role="dialog"
      aria-label="Assistente AGR"
      aria-modal="false"
    >
      <div className="ch-panel__header">
        <div className="ch-panel__identity">
          <div className="ch-panel__avatar" aria-hidden="true">
            GGia
          </div>
          <div className="ch-panel__info">
            <span className="ch-panel__title">Assistente AGR</span>
            <span className="ch-panel__status">Online </span>
          </div>
        </div>

        <div className="ch-panel__actions">
          <button
            onClick={handleExpand}
            title="Abrir em tela cheia"
            aria-label="Abrir em tela cheia"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
            </svg>
          </button>
          <button onClick={onClose} title="Fechar" aria-label="Fechar painel">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      <ChatWindow
        messages={messages}
        isStreaming={isStreaming}
        onSend={sendMessage}
        compact={true}
      />
    </div>
  );

  // createPortal renderiza o painel diretamente no <body>,
  // fora de qualquer hierarquia de layout — resolve o problema de posicionamento
  return createPortal(panel, document.body);
}
