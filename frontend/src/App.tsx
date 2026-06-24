import { useState, useCallback } from 'react';
import { ChatProvider } from './features/chat/context/ChatContext';
import { Sidebar } from "./components/Sidebar";
import ChatPage from './features/chat/pages/ChatPage';
import './app.css';

export interface Conversation {
  id: string;
  title: string;
  createdAt: Date;
}

export default function App() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  const handleNewChat = useCallback(() => {
    const id = crypto.randomUUID();
    setConversations(prev => [{
      id,
      title: 'Nova conversa',
      createdAt: new Date(),
    }, ...prev]);
    setActiveId(id);
  }, []);

  return (
    <ChatProvider>
      <div className="app-layout">
        <Sidebar
          conversations={conversations}
          activeId={activeId}
          onSelect={setActiveId}
          onNewChat={handleNewChat}
        />
        <main className="app-main">
          <ChatPage
            conversationId={activeId}
            onTitleChange={(title) => {
              setConversations(prev =>
                prev.map(c => c.id === activeId ? { ...c, title } : c)
              );
            }}
          />
        </main>
      </div>
    </ChatProvider>
  );
}