import { useEffect, useRef } from 'react';
import { useChat } from '../context/ChatContext';
import { ChatInput } from '../components/ChatInput';
import { MessageBubble } from '../components/MessageBubble';
import "../styles/chat.css";

const SUGGESTIONS = [
  'Como solicitar férias?',
  'Quais são meus benefícios?',
  'Como registrar um atestado?',
  'Fale sobre o recadastramento',
];

interface Props {
  conversationId: string | null;
  onTitleChange?: (title: string) => void;
}

export default function ChatPage({ conversationId, onTitleChange }: Props) {
  const { messages, isStreaming, sendMessage, clearMessages } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll para o fim a cada nova mensagem
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages]);

  // Atualiza o título da conversa na sidebar com a primeira pergunta
  useEffect(() => {
    if (messages.length === 1 && messages[0].role === 'user') {
      const title = messages[0].content.slice(0, 40);
      onTitleChange?.(title);
    }
  }, [messages, onTitleChange]);

  // Limpa o chat quando troca de conversa
  useEffect(() => {
    clearMessages();
  }, [conversationId]);

  const isEmpty = messages.length === 0;
  const today = new Date().toLocaleDateString('pt-BR', {
    day: '2-digit', month: 'long',
  });

  return (
    <main className="ch-page">
      <div className="ch-container">

        {/* Header */}
        <div className="ch-page__welcome">
          <div className="ch-page__welcome-left">
            <div className="ch-page__logo" aria-hidden="true">G</div>
            <div>
              <p className="ch-page__greeting">GGia</p>
              <p className="ch-page__subtitle">Online</p>
            </div>
          </div>
          {!isEmpty && (
            <button className="ch-page__new-chat" onClick={clearMessages}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" style={{ marginRight: 4 }}>
                <path d="M12 5v14M5 12h14"/>
              </svg>
              Nova conversa
            </button>
          )}
        </div>

        {/* Mensagens */}
        <div className="ch-page__messages">
          {isEmpty ? (
            <div className="ch-page__empty-state">
              <p className="ch-page__empty-title">Olá, como posso ajudar você?</p>
              <p className="ch-page__empty-sub">
                Vamos lá?
              </p>
              <div className="ch-page__suggestions">
                {SUGGESTIONS.map(s => (
                  <button
                    key={s}
                    className="ch-page__suggestion"
                    onClick={() => sendMessage(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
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
                    msg.role === 'assistant'
                  }
                />
              ))}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Input */}
        <div className="ch-page__input-wrap">
          <ChatInput
            onSend={sendMessage}
            disabled={isStreaming}
            placeholder="Pergunte algo à GGia…"
          />
          <p className="ch-page__disclaimer">
            As respostas podem conter erros — verifique informações importantes
          </p>
        </div>

      </div>
    </main>
  );
}