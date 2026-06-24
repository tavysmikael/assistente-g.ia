import { useState } from 'react';
import type { Conversation } from '../App';
import './Sidebar.css';

interface Props {
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNewChat: () => void;
}

function groupByDate(conversations: Conversation[]) {
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const weekAgo = new Date(today);
  weekAgo.setDate(today.getDate() - 7);

  const groups: Record<string, Conversation[]> = {
    'Hoje': [],
    'Ontem': [],
    'Semana passada': [],
    'Mais antigos': [],
  };

  conversations.forEach(c => {
    const d = new Date(c.createdAt);
    if (d.toDateString() === today.toDateString()) {
      groups['Hoje'].push(c);
    } else if (d.toDateString() === yesterday.toDateString()) {
      groups['Ontem'].push(c);
    } else if (d >= weekAgo) {
      groups['Semana passada'].push(c);
    } else {
      groups['Mais antigos'].push(c);
    }
  });

  return groups;
}

export function Sidebar({ conversations, activeId, onSelect, onNewChat }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const groups = groupByDate(conversations);

  if (collapsed) {
    return (
      <aside className="sidebar sidebar--collapsed">
        <button
          className="sidebar__toggle"
          onClick={() => setCollapsed(false)}
          aria-label="Expandir sidebar"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </button>
      </aside>
    );
  }

  return (
    <aside className="sidebar">
      {/* Topo: logo + botão nova conversa */}
      <div className="sidebar__top">
        <div className="sidebar__brand">
          <div className="sidebar__logo" aria-hidden="true">G</div>
          <span className="sidebar__name">GGia</span>
        </div>

        <div className="sidebar__actions">
          <button
            className="sidebar__new-chat"
            onClick={onNewChat}
            title="Nova conversa"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12h14"/>
            </svg>
            Nova conversa
          </button>

          <button
            className="sidebar__collapse"
            onClick={() => setCollapsed(true)}
            title="Recolher"
            aria-label="Recolher sidebar"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Lista de conversas */}
      <div className="sidebar__list" role="list">
        {conversations.length === 0 ? (
          <p className="sidebar__empty">Nenhuma conversa ainda.</p>
        ) : (
          Object.entries(groups).map(([label, items]) =>
            items.length === 0 ? null : (
              <div key={label}>
                <p className="sidebar__section">{label}</p>
                {items.map(c => (
                  <button
                    key={c.id}
                    className={`sidebar__item ${c.id === activeId ? 'sidebar__item--active' : ''}`}
                    onClick={() => onSelect(c.id)}
                    role="listitem"
                    title={c.title}
                  >
                    {c.title}
                  </button>
                ))}
              </div>
            )
          )
        )}
      </div>
    </aside>
  );
}