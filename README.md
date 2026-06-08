# AI Venture Studio

AI Venture Studio is a MERN SaaS application that converts startup ideas into investor-ready business blueprints through a human-approved multi-agent workflow.

## Stack

- Client: React, Vite, TailwindCSS, React Query, Zustand, React Flow, Framer Motion, Recharts
- Server: Node.js, Express, MongoDB, Mongoose, Ollama, LangGraph-ready workflow services, ChromaDB-ready memory service, Nodemailer, PDFKit
- Search: Tavily Free Tier with DuckDuckGo fallback hooks

## Quick Start

```bash
npm run install:all
cp server/.env.example server/.env
npm run dev
```

Client: http://localhost:5173

Server: http://localhost:4000

The server includes graceful fallbacks so you can explore the workflow before MongoDB, Ollama, Tavily, or ChromaDB are running.

## Environment

Create `server/.env` from `server/.env.example`.

For local AI generation, run Ollama and pull a supported model:

```bash
ollama pull llama3
```

## Implemented Product Surface

- Startup idea submission
- JWT auth endpoints
- Project dashboard
- Live workflow state model
- Agent reports for market, competitor, opportunity, product, PRD, architecture, revenue, financials, GTM, investor, and pitch deck
- Human approval, regenerate, and edit endpoints
- Auto-run workflow endpoint
- Startup Boardroom mode
- Startup Health Score
- Markdown, JSON, and PDF exports
- Email delivery service
- RAG memory service abstraction
- Analytics summaries

