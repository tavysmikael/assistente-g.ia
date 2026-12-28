
# G.ia — Local AI Chatbot

A standalone AI chatbot application built with **React, NestJS, TypeScript, and Ollama**, featuring real-time response streaming through Server-Sent Events (SSE).

Originally developed as an isolated module of an internal enterprise platform, this repository demonstrates how an AI-powered chat feature can be extracted into an independent application using the **Bounded Context** concept from Domain-Driven Design (DDD).

The project uses a locally hosted language model, configurable system prompts, and a decoupled frontend and backend architecture.

> **Project scope:** This repository is a sanitized, standalone version of an internal enterprise chatbot module. Company-specific information and sensitive business data have been removed. It is intended for educational and portfolio purposes, not as an official enterprise system.

---

## 1. Project Overview

**G.ia** is an AI assistant interface originally designed to support employees with questions about internal processes, regulations, and enterprise tools.

The standalone version focuses on the engineering foundations of an AI-powered conversational application:

- Real-time AI response streaming.
- Local language model integration.
- Decoupled frontend and backend.
- Configurable system prompts.
- Input validation and structured API requests.
- Modular architecture designed for future AI agent capabilities.

The application uses Ollama to run a language model locally, avoiding the need for a third-party inference API in the current implementation.

## 2. Main Features

### AI conversation

- Interactive chatbot interface.
- Real-time response streaming.
- Local language model integration through Ollama.
- Configurable system prompts.
- Welcome screen with suggested questions.

### User interface

- Conversation sidebar.
- Conversation history grouped by date in the interface.
- Dark mode with CSS design tokens.
- Floating panels rendered using React `createPortal`.
- Responsive chat experience.

### Backend

- REST API built with NestJS.
- Server-Sent Events (SSE) streaming endpoint.
- DTO-based input validation.
- NestJS `ValidationPipe`.
- Dependency injection and modular backend organization.

### Local AI execution

- Ollama integration.
- Qwen2.5-Coder 7B model.
- Local inference endpoint.
- No external inference API required by the current architecture.

The actual privacy boundary depends on the application configuration and the network environment in which it runs.

---

## 3. System Architecture

The application follows a decoupled frontend/backend architecture.

```mermaid
flowchart TD
    USER["User"]
    FRONTEND["React + Vite + TypeScript"]
    API["NestJS Backend"]
    VALIDATION["DTO Validation"]
    STREAM["SSE Streaming Endpoint"]
    OLLAMA["Ollama Local API"]
    MODEL["Qwen2.5-Coder 7B"]

    USER --> FRONTEND
    FRONTEND -->|"POST /api/v1/chat/stream"| API
    API --> VALIDATION
    VALIDATION --> STREAM
    STREAM -->|"HTTP"| OLLAMA
    OLLAMA --> MODEL
    MODEL --> OLLAMA
    OLLAMA --> STREAM
    STREAM -->|"SSE events"| FRONTEND
```

### Component responsibilities

| Component | Responsibility |
|---|---|
| React frontend | Chat interface and user interactions |
| Vite | Frontend development server and build tooling |
| NestJS backend | API endpoints and application logic |
| DTOs | Request validation and input structure |
| SSE endpoint | Streaming AI responses to the client |
| Ollama | Local model execution and inference |
| Qwen2.5-Coder 7B | Language model used for response generation |

### Request lifecycle

1. The user submits a message through the React interface.
2. The frontend sends an HTTP request to the NestJS backend.
3. The backend validates the incoming request.
4. The backend communicates with the local Ollama API.
5. Ollama generates the model response.
6. The backend streams the response to the frontend using SSE.
7. The frontend progressively renders the received content.

---

## 4. Why Server-Sent Events?

The application uses **Server-Sent Events (SSE)** to deliver generated content incrementally.

SSE is a unidirectional communication mechanism: the server sends events to the client over an HTTP connection.

This is suitable for the current chatbot workflow because the client submits a request through HTTP and then receives a continuous stream of generated content.

| Technology | Communication model | Current use case |
|---|---|---|
| HTTP REST | Request and response | Submit chat messages |
| SSE | Server to client | Stream generated responses |
| WebSocket | Bidirectional | Not required by the current interaction model |

WebSocket could become useful if the application evolves to support persistent bidirectional communication, real-time collaboration, or interactive agent control. For the current response-streaming requirement, SSE provides a simpler approach.

---

## 5. Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React | User interface |
| Frontend tooling | Vite | Development server and build |
| Language | TypeScript | Static typing |
| Backend | NestJS | Application API |
| Validation | class-validator | Declarative input validation |
| Validation integration | DTOs and ValidationPipe | Request validation |
| AI runtime | Ollama | Local language model execution |
| Language model | Qwen2.5-Coder 7B | Text generation |
| Communication | HTTP and SSE | Frontend/backend communication |
| Styling | CSS | Application styling and design tokens |
| UI rendering | React createPortal | Floating panels |

---

## 6. Getting Started

### Prerequisites

Install the following software:

- [Node.js](https://nodejs.org/) 18 or later.
- [npm](https://www.npmjs.com/).
- [Ollama](https://ollama.com/).
- Git.

The selected language model requires sufficient system memory and computational resources. Actual inference performance depends on the hardware and Ollama configuration.

### 6.1 Install Ollama

Download and install Ollama:

https://ollama.com/

Download the model:

```bash
ollama pull qwen2.5-coder:7b
```

Start Ollama if it is not already running:

```bash
ollama serve
```

The default local API endpoint is:

```text
http://localhost:11434
```

Verify that the model is available:

```bash
ollama list
```

### 6.2 Clone the repository

Replace the repository URL below with the actual public GitHub URL:

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git

cd YOUR_REPOSITORY
```

### 6.3 Start the backend

Open a terminal:

```bash
cd backend

npm install

cp .env.example .env

npm run start:dev
```

The backend runs at:

```text
http://localhost:3001
```

The backend uses NestJS to expose the chat API and communicate with Ollama.

### 6.4 Start the frontend

Open another terminal:

```bash
cd frontend

npm install

cp .env.example .env

npm run dev
```

The Vite development server normally uses:

```text
http://localhost:5173
```

If that port is already occupied, Vite may select another available port, such as 5174.

### 6.5 Start the application

Ensure that the following services are running:

| Service | Default endpoint |
|---|---|
| React frontend | `http://localhost:5173` |
| NestJS backend | `http://localhost:3001` |
| Ollama API | `http://localhost:11434` |

Open the frontend URL in your browser to access G.ia.

---

## 7. Environment Variables

The current project uses environment files for frontend and backend configuration.

### Frontend — `frontend/.env`

```env
VITE_API_URL=http://localhost:3001/api/v1
```

This variable defines the backend API base URL used by the frontend.

### Backend — `backend/.env`

```env
PORT=3001
```

No additional mandatory backend environment variables are documented in the current implementation.

The Ollama endpoint is currently configured to use:

```text
http://localhost:11434
```

If the architecture is extended to support remote model servers, this endpoint should become configurable.

---

## 8. Frontend Architecture

The frontend is implemented with React, TypeScript, and Vite.

Its responsibilities include:

- Managing chat interactions.
- Displaying generated messages.
- Receiving streamed content.
- Managing interface state.
- Displaying conversation navigation.
- Rendering floating interface panels.
- Applying the application's visual design system.

### Frontend engineering concepts

**React Context API**

Used to share application state across components without introducing an external state-management library.

**Custom Hooks**

Encapsulate reusable state and application behavior.

**React createPortal**

Allows floating interface elements to be rendered outside their parent DOM hierarchy, avoiding common positioning and stacking conflicts.

**CSS Design Tokens**

Centralize visual properties such as colors and other design values, making the dark theme easier to maintain.

---

## 9. Backend Architecture

The backend uses NestJS and TypeScript.

NestJS provides a modular application structure based on modules, controllers, providers, and dependency injection.

The backend is responsible for:

- Receiving chat requests.
- Validating request payloads.
- Communicating with Ollama.
- Managing the streaming response.
- Returning generated content to the frontend.

### Request validation

The project uses:

- Data Transfer Objects (DTOs).
- `class-validator`.
- NestJS `ValidationPipe`.

This approach keeps input validation declarative and separates request validation from the core application logic.

### Dependency injection

NestJS dependency injection allows application components to depend on abstractions and registered providers rather than manually constructing their dependencies.

This improves modularity and makes future changes to the AI integration easier to organize.

---

## 10. Local Language Model Integration

The current implementation uses **Ollama** to run the Qwen2.5-Coder 7B model locally.

This architecture offers several advantages:

- No external inference API is required.
- Model execution can remain within the local environment.
- No per-request third-party inference API charge is required.
- Model execution can be tested independently of the frontend.

However, local execution does not automatically guarantee complete data privacy. Network configuration, application telemetry, operating system behavior, and future integrations must also be considered.

### Current model configuration

| Property | Value |
|---|---|
| Runtime | Ollama |
| Model | Qwen2.5-Coder 7B |
| API endpoint | `localhost:11434` |
| Execution | Local inference |

The current implementation uses a configured model rather than a fully implemented multi-model orchestration system.

---

## 11. Domain-Driven Design: Bounded Context

One of the main architectural concepts demonstrated by this project is **Bounded Context**, from Domain-Driven Design (DDD).

The original chatbot was part of a larger enterprise platform. Its extraction into a standalone repository demonstrates how a feature with clearly defined responsibilities can be isolated from a broader application.

The goal is to reduce unnecessary coupling and allow the chatbot module to evolve independently.

### Original context

```text
Enterprise Platform
       |
       +-- Employee Portal
       |
       +-- Internal Services
       |
       +-- Business Modules
       |
       +-- G.ia AI Assistant
```

### Standalone context

```text
G.ia
 |
 +-- React Frontend
 |
 +-- NestJS Backend
 |
 +-- Ollama Integration
 |
 +-- AI Chat Experience
```

This separation creates a foundation for future independent development and integration with other enterprise applications.

---

## 12. Security and Privacy Considerations

The public repository is a sanitized extraction of an internal enterprise project.

Company-specific information and sensitive business data were removed before publication.

The current application uses local model execution, but it should not be considered production-ready or automatically compliant with privacy regulations.

Before using this architecture with real enterprise information, additional controls would be necessary:

- User authentication.
- Authorization and access control.
- Secure communication.
- Input validation and sanitization.
- Sensitive data handling.
- Audit logging.
- Prompt injection defenses.
- Protection against unauthorized access to model endpoints.
- Data retention and deletion policies.
- Infrastructure and network security controls.

The current repository does not claim to implement these enterprise security controls.

---

## 13. Planned Improvements

The following capabilities are planned but are not part of the currently documented implementation.

- [ ] Conversation persistence using a database.
- [ ] Specialized AI agent architecture.
- [ ] Central agent orchestrator.
- [ ] Retrieval-Augmented Generation (RAG).
- [ ] Document ingestion and retrieval.
- [ ] LDAP authentication.
- [ ] Runtime model selection.
- [ ] Multi-model provider support.
- [ ] Conversation context management.
- [ ] Role-based access control.
- [ ] Automated backend and frontend tests.
- [ ] Docker-based development environment.
- [ ] Structured observability and logging.

### Future AI architecture

A possible future architecture could introduce an orchestration layer responsible for routing requests to specialized agents.

```mermaid
flowchart TD
    USER["User"]
    CHAT["Chat API"]
    ORCHESTRATOR["Agent Orchestrator"]

    A1["Regulatory Agent"]
    A2["Process Agent"]
    A3["Knowledge Agent"]

    RAG["RAG Retrieval Layer"]
    DOCS["Document Sources"]
    LLM["Local LLM Runtime"]

    USER --> CHAT
    CHAT --> ORCHESTRATOR

    ORCHESTRATOR --> A1
    ORCHESTRATOR --> A2
    ORCHESTRATOR --> A3

    A1 --> RAG
    A2 --> RAG
    A3 --> RAG

    DOCS --> RAG
    RAG --> LLM
    LLM --> ORCHESTRATOR
    ORCHESTRATOR --> CHAT
```

This diagram represents a proposed architectural direction, not an implemented feature.

---

## 14. Engineering Concepts Demonstrated

The project provides practical experience with several software engineering concepts.

### AI Engineering

- Local language model integration.
- Prompt configuration.
- LLM inference workflows.
- Streaming generated content.
- Foundations for specialized AI agents.

### Backend Engineering

- NestJS architecture.
- REST API design.
- DTO validation.
- Dependency injection.
- Modular application structure.
- HTTP streaming.

### Frontend Engineering

- React component architecture.
- TypeScript.
- Context API.
- Custom Hooks.
- Portal-based rendering.
- CSS design systems.

### Software Architecture

- Bounded Context.
- Separation of responsibilities.
- Frontend/backend decoupling.
- Local service integration.
- Extensible AI architecture.

### Communication

- HTTP request/response.
- Server-Sent Events.
- Incremental response rendering.
- Local model API integration.

---

## 15. Project Structure

The repository is organized into two main application layers:

```text
.
├── backend/
│   ├── src/
│   │   └── NestJS application
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   └── React application
│   ├── .env.example
│   └── package.json
│
└── README.md
```

The exact internal organization should be kept aligned with the actual repository structure as the application evolves.

---

## 16. Project Origin

G.ia was originally developed as part of **HUB-AGR**, an internal enterprise portal associated with the Goiás State Regulatory Agency (AGR).

The original platform used a monorepo architecture with:

- pnpm workspaces.
- Turborepo.
- NestJS backend.
- React frontend.

This repository contains an isolated version of the chatbot module, with company-sensitive content removed.

The extraction demonstrates how a well-defined application capability can be separated from a larger system and developed independently.

No confidential company data, internal documents, credentials, or production integrations should be included in this public repository.

---

## 17. License

This repository originated from an internal enterprise project.

The publication of a sanitized version does not automatically grant permission to reuse, modify, or redistribute all original components.

A formal license should only be added after confirming the applicable intellectual property and publication permissions.

