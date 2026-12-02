# Aurora — AI Workspace

> A personal AI workspace UI: chat with Gemini, manage agents, skills, MCP connections, workflows and long-term memory from a single dark, glassmorphism dashboard.

![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Gemini](https://img.shields.io/badge/Google_Gemini-API-8E75B2?logo=googlegemini&logoColor=white)

🇧🇷 [Leia em português](README.pt-BR.md)

![Chat](docs/screenshots/chat.jpg)

## What it is

Aurora is a **front-end prototype** for a "second brain" assistant. The goal is one place to talk to an LLM and to see and control what sits behind it: which agents are running, which skills they can call, which MCP servers they can reach, which workflows are scheduled and what the assistant remembers.

The chat is wired to the real **Google Gemini API** with multi-turn history. The other screens (agents, skills, MCP, workflows, memory, analytics) are interactive UI built on mock data, designed as the control surface for a future backend.

## Features

| Area | What you get |
| --- | --- |
| 💬 **Chat** | Gemini chat with conversation history and a system persona, loading state and error handling |
| 🤖 **Agents & protocols** | Agent fleet with status, autonomy metrics and MCP toggle |
| 🧩 **Skills & workflows** | Skill catalog with status (active / idle / error), run and configure actions, add-skill form |
| 🔌 **MCP manager** | Model Context Protocol connections and their health |
| 🧠 **Memory & knowledge** | Knowledge sources and memory entries the assistant can draw on |
| 📊 **Insights** | Data / AI analytics cards |
| ⚙️ **Settings & profile** | Global settings, API integrations, profile |
| 📱 **Responsive** | Sidebar on desktop, bottom navigation on mobile |

## Screenshots

| Agents | Skills | MCP |
| --- | --- | --- |
| ![Agents](docs/screenshots/agents.jpg) | ![Skills](docs/screenshots/skills.jpg) | ![MCP](docs/screenshots/mcp.jpg) |

| Memory | Workflows | Sign in |
| --- | --- | --- |
| ![Memory](docs/screenshots/memory.jpg) | ![Workflows](docs/screenshots/workflows.jpg) | ![Login](docs/screenshots/login.jpg) |

## Tech stack

- **React 19** + **TypeScript**, bundled with **Vite 6**
- **Tailwind CSS 4** with custom design tokens (aurora palette, glass cards)
- **React Router 7** with nested layouts and a protected route
- **@google/genai** SDK (`chats.create` with history and `systemInstruction`)
- **Motion / Framer Motion** for transitions, **lucide-react** icons

## Architecture

```mermaid
flowchart LR
    U[User] --> R[React Router]
    R --> L[Layout: sidebar + mobile nav]
    L --> C[ChatDashboard]
    L --> P[Agents / Skills / MCP / Workflows / Memory]
    C --> G[lib/gemini.ts]
    G -->|chats.create + history| API[(Google Gemini API)]
    A[AuthContext: demo session] --> R
```

```
src/
├── AppRouter.tsx        # routes, protected layout
├── contexts/AuthContext # demo session (localStorage)
├── components/          # Layout, Avatar
├── lib/gemini.ts        # Gemini client, chat with history
└── pages/               # Chat, Agents, Skills, MCP, Workflows, Memory, ...
```

## Getting started

**Requirements:** Node.js 20+ and a [Gemini API key](https://aistudio.google.com/apikey).

```bash
git clone https://github.com/m4rkdevbr/Mark-Brain.git
cd Mark-Brain
npm install
cp .env.example .env.local   # set GEMINI_API_KEY
npm run dev                  # http://localhost:3000
```

On the sign-in screen, click **Acessar Cérebro**: it opens a local demo session (no account needed).

| Variable | Description |
| --- | --- |
| `GEMINI_API_KEY` | Your Gemini API key |
| `GEMINI_CHAT_MODEL` | Optional. Model id for chat (default `gemini-3.1-pro-preview`) |

Scripts: `npm run dev`, `npm run build`, `npm run preview`, `npm run lint` (type check).

## Security note

This is a client-only prototype: the Gemini key is injected at build time and is visible in the browser bundle. Use it locally or with a restricted key. Moving the call behind a server proxy is the first roadmap item.

## Roadmap

- [ ] Server proxy for Gemini (key off the client) with streaming responses
- [ ] Real authentication (OAuth) instead of the demo session
- [ ] Persist chats and memory (PostgreSQL + vector store for retrieval)
- [ ] Connect the agents and skills screens to a real MCP client
- [ ] Voice input on the microphone button
- [ ] Unit tests (Vitest) and CI

## Author

**Fábio Mirante** — AI & full-stack developer
[LinkedIn](https://www.linkedin.com/in/m4rkdev/) · [GitHub](https://github.com/m4rkdevbr)
