# Aurora — AI Workspace

> Interface de workspace pessoal de IA: converse com o Gemini e gerencie agentes, skills, conexões MCP, workflows e memória de longo prazo em um único painel escuro em estilo glassmorphism.

![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Gemini](https://img.shields.io/badge/Google_Gemini-API-8E75B2?logo=googlegemini&logoColor=white)

🇺🇸 [Read in English](README.md)

![Chat](docs/screenshots/chat.jpg)

## O que é

Aurora é um **protótipo de front-end** de um assistente "segundo cérebro". A ideia é ter um só lugar para conversar com um LLM e ver e controlar o que está por trás dele: quais agentes estão rodando, quais skills eles podem usar, quais servidores MCP alcançam, quais workflows estão agendados e o que o assistente lembra.

O chat está ligado à **API do Google Gemini** de verdade, com histórico de conversa. As demais telas (agentes, skills, MCP, workflows, memória, analytics) são UI interativa com dados simulados, desenhadas como painel de controle para um backend futuro.

## Funcionalidades

| Área | O que entrega |
| --- | --- |
| 💬 **Chat** | Chat com Gemini, histórico de conversa, persona de sistema, estado de carregamento e tratamento de erros |
| 🤖 **Agentes e protocolos** | Frota de agentes com status, métricas de autonomia e chave MCP |
| 🧩 **Skills & workflows** | Catálogo de skills com status (ativa / ociosa / erro), ações de executar e configurar, formulário de nova skill |
| 🔌 **MCP manager** | Conexões Model Context Protocol e sua saúde |
| 🧠 **Memória e conhecimento** | Fontes de conhecimento e memórias que o assistente usa |
| 📊 **Insights** | Cards de analytics de dados e IA |
| ⚙️ **Configurações e perfil** | Configurações globais, integrações de API, perfil |
| 📱 **Responsivo** | Sidebar no desktop, navegação inferior no mobile |

## Telas

| Agents | Skills | MCP |
| --- | --- | --- |
| ![Agents](docs/screenshots/agents.jpg) | ![Skills](docs/screenshots/skills.jpg) | ![MCP](docs/screenshots/mcp.jpg) |

| Memória | Workflows | Login |
| --- | --- | --- |
| ![Memory](docs/screenshots/memory.jpg) | ![Workflows](docs/screenshots/workflows.jpg) | ![Login](docs/screenshots/login.jpg) |

## Stack

- **React 19** + **TypeScript**, empacotado com **Vite 6**
- **Tailwind CSS 4** com design tokens próprios (paleta aurora, cards de vidro)
- **React Router 7** com layouts aninhados e rota protegida
- **@google/genai** SDK (`chats.create` com histórico e `systemInstruction`)
- **Motion / Framer Motion** para transições, ícones **lucide-react**

## Arquitetura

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
├── AppRouter.tsx        # rotas, layout protegido
├── contexts/AuthContext # sessão demo (localStorage)
├── components/          # Layout, Avatar
├── lib/gemini.ts        # cliente Gemini, chat com histórico
└── pages/               # Chat, Agents, Skills, MCP, Workflows, Memory, ...
```

## Como rodar

**Requisitos:** Node.js 20+ e uma [Gemini API key](https://aistudio.google.com/apikey).

```bash
git clone https://github.com/m4rkdevbr/Mark-Brain.git
cd Mark-Brain
npm install
cp .env.example .env.local   # set GEMINI_API_KEY
npm run dev                  # http://localhost:3000
```

Na tela de login, clique em **Acessar Cérebro**: abre uma sessão demo local (sem conta).

| Variável | Descrição |
| --- | --- |
| `GEMINI_API_KEY` | Sua chave da API Gemini |
| `GEMINI_CHAT_MODEL` | Opcional. Modelo usado no chat (padrão `gemini-3.1-pro-preview`) |

Scripts: `npm run dev`, `npm run build`, `npm run preview`, `npm run lint` (checagem de tipos).

## Nota de segurança

Este é um protótipo só de cliente: a chave do Gemini é injetada no build e fica visível no bundle do navegador. Use localmente ou com uma chave restrita. Levar a chamada para um proxy no servidor é o primeiro item do roadmap.

## Roadmap

- [ ] Proxy no servidor para o Gemini (chave fora do cliente) com respostas em streaming
- [ ] Autenticação real (OAuth) no lugar da sessão demo
- [ ] Persistir chats e memória (PostgreSQL + banco vetorial para busca)
- [ ] Ligar as telas de agentes e skills a um cliente MCP real
- [ ] Entrada de voz no botão de microfone
- [ ] Testes unitários (Vitest) e CI

## Autor

**Fábio Mirante** — desenvolvedor de IA e full-stack
[LinkedIn](https://www.linkedin.com/in/m4rkdev/) · [GitHub](https://github.com/m4rkdevbr)
