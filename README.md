# Chatbot GGia  — Assistente de IA com streaming em tempo real

> Projeto desacoplado do **HUB-AGR** (Agência Goiana de Regulação), com a remoção de partes que continha dados sensesiveis da empresa.  
> Demonstra uma arquitetura de chatbot com IA local, streaming SSE e 
> design de agentes especializados.

![Stack](https://img.shields.io/badge/NestJS-E0234E?style=flat&logo=nestjs&logoColor=white)
![Stack](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)
![Stack](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Stack](https://img.shields.io/badge/Ollama-000000?style=flat&logo=ollama&logoColor=white)

---

## Sobre o projeto

Este repositório contém o módulo de chat com IA extraído do HUB-AGR,
um portal interno desenvolvido para a AGR (Agência Goiana de Regulação).

O objetivo da extração foi isolar a feature de chat como um projeto
standalone, demonstrando o conceito de **Bounded Context** — uma prática
do Domain-Driven Design onde módulos com responsabilidades bem definidas
podem existir e evoluir de forma independente.

O assistente se chama **GGia** (sigla interna da AGR) e foi projetado
para responder dúvidas sobre processos internos, regulamentações e
ferramentas do portal.

---

## Arquitetura

┌─────────────────┐     POST /api/v1/chat/stream      ┌──────────────────┐

│  React + Vite   │ ──────────────────────────────── ▶ │  NestJS Backend  │

│  (porta 5173)   │ ◀ ──────── SSE streaming ───────── │  (porta 3001)    │

└─────────────────┘                                    └────────┬─────────┘

│ HTTP

▼

┌──────────────────┐

│  Ollama (local)  │

│  localhost:11434  │

│  qwen2.5-coder:7b│

└──────────────────┘


### Por que SSE e não WebSocket?

SSE (Server-Sent Events) é unidirecional — perfeito para streaming de IA,
onde o servidor envia tokens e o cliente só recebe. WebSocket seria mais
complexo sem oferecer vantagem real nesse caso de uso.

### Por que Ollama local?

- Zero custo de API
- Privacidade total dos dados (nada sai da rede local)
- Ideal para ambientes corporativos com restrições de LGPD

---

## Stack

| Camada | Tecnologia | Função |
|---|---|---|
| Frontend | React + Vite + TypeScript | Interface do chat com streaming |
| Backend | NestJS | API REST + SSE endpoint |
| Validação | class-validator + DTOs | Validação declarativa de entrada |
| IA | Ollama + Qwen2.5-Coder 7B | Modelo de linguagem local |
| Estilo | CSS puro com tokens | Design system próprio, dark mode |

---

## Funcionalidades

- Streaming de respostas em tempo real (token por token)
- Sidebar com histórico de conversas agrupado por data
- Dark mode com tokens CSS
- Painel flutuante via `createPortal` (sem conflito de posicionamento)
- Validação de entrada com DTO + `ValidationPipe` do NestJS
- System prompt configurável por agente
- Tela de boas-vindas com sugestões de perguntas

---

## Pré-requisitos

- [Node.js](https://nodejs.org) 18 ou superior
- [Ollama](https://ollama.ai) instalado e rodando localmente
- Modelo baixado:

```bash
ollama pull qwen2.5-coder:7b
```

---

## Como rodar

### 1. Clone o repositório

```bash
git clone https://github.com/SEU_USUARIO/ggia-chat.git
cd ggia-chat
```

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env
npm run start:dev
```

O backend sobe em `http://localhost:3001`.

### 3. Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

O frontend sobe em `http://localhost:5174` (ou 5173 se disponível).

---

## Variáveis de ambiente

### `frontend/.env`
```env
VITE_API_URL=http://localhost:3001/api/v1
```

### `backend/.env`
```env
# Sem variáveis obrigatórias por enquanto.
# Ollama é sempre localhost:11434.
PORT=3001
```

---

## Conceitos aplicados

Este projeto foi construído com foco em aprendizado e boas práticas:

- **SSE (Server-Sent Events)** — streaming unidirecional servidor → cliente
- **Injeção de dependências** — NestJS resolve dependências automaticamente via `@Module`
- **DTO + class-validator** — validação declarativa com decorators TypeScript
- **Context API + custom hooks** — gerenciamento de estado sem biblioteca externa
- **`createPortal`** — renderização fora da hierarquia DOM para painéis flutuantes
- **Bounded Context (DDD)** — módulo extraído e independente do sistema original
- **Conventional Commits** — padrão de mensagens de commit (`feat:`, `fix:`, `docs:`)

---

## Origem do projeto

Este módulo foi originalmente desenvolvido como parte do **HUB-AGR**,
um portal interno construído com monorepo (pnpm workspaces + Turborepo),
NestJS no backend e React no frontend.

A extração demonstra como uma feature bem encapsulada pode ser desacoplada
de um sistema maior e publicada como projeto independente — prática comum
em times que evoluem aplicações monolíticas para arquiteturas modulares.

---

## Próximos passos planejados

- [ ] Persistência de conversas (banco de dados)
- [ ] Arquitetura de agentes especializados com orquestrador central
- [ ] RAG (Retrieval-Augmented Generation) com documentos da AGR
- [ ] Autenticação via LDAP
- [ ] Suporte a múltiplos modelos (troca em runtime)

---

## Lincença 

Desenvolvido para ser impletamentado a uma Hub empresearial, como parte do projeto interno da empresa.

[![GitHub](https://img.shields.io/badge/GitHub-tavysmikael-181717?style=flat&logo=github)](https://github.com/tavysmikael)
