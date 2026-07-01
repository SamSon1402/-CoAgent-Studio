# CoAgent-Studio

A collaborative, real-time editor for AI customer-support agents. Your team edits an
agent's **instructions**, **behaviour rules**, and **tone** together — and a **live preview**
regenerates replies from the current config, with no deploy step. The config the team
edits *is* the agent's behaviour.

Built as a full-stack TypeScript monorepo.

## Stack

| Layer      | Tech                                             |
| ---------- | ------------------------------------------------ |
| Web        | React 18 + TypeScript, Vite                      |
| Server     | Node.js + TypeScript, Express, `ws` (WebSocket)  |
| Realtime   | WebSocket room per agent (config patch broadcast)|
| AI         | Anthropic Messages API, with a deterministic mock provider |
| Data       | Prisma + Postgres (in-memory store by default)   |
| Tooling    | pnpm workspaces, ESLint, Prettier, GitHub Actions|
| Deploy     | Dockerised API (AWS ECS Fargate / App Runner); web to S3 + CloudFront |

## Structure

```
coagent-studio/
├─ apps/
│  ├─ web/                 # React + Vite client
│  │  └─ src/
│  │     ├─ hooks/useCollab.ts     # WebSocket sync + presence
│  │     ├─ components/            # editor, rules, tone, preview, presence
│  │     └─ api.ts                 # typed REST client
│  └─ server/              # Express + WebSocket API
│     ├─ src/
│     │  ├─ routes/agents.ts       # GET/PUT config, POST preview
│     │  ├─ realtime/collab.ts     # rooms + patch broadcast
│     │  ├─ agent/                 # prompt builder + provider abstraction
│     │  └─ store/agentStore.ts    # persistence boundary (in-mem | Prisma)
│     ├─ prisma/schema.prisma      # Agent / Rule / Revision models
│     └─ Dockerfile
└─ packages/
   └─ shared/              # wire types shared by client + server
```

## Run locally

```bash
pnpm install
cp .env.example .env        # optional: add ANTHROPIC_API_KEY for real replies
pnpm dev                    # starts server (:8787) and web (:5173)
```

Open two browser tabs on http://localhost:5173 to see real-time collaboration:
editing a rule in one tab updates the other, and the preview reflects it immediately.

Without an `ANTHROPIC_API_KEY`, the preview uses the deterministic mock provider so the
whole flow works with zero credentials.

## Design notes

- **Typed contracts.** All client/server messages live in `@coagent/shared`, so the REST
  and WebSocket payloads can't drift.
- **Provider abstraction.** `generateReply` swaps between the Anthropic and mock providers
  behind one `Complete` interface — the rest of the app doesn't know which is live.
- **Persistence boundary.** Routes talk to an `AgentStore` interface; the in-memory
  implementation ships by default, `PrismaAgentStore` is a drop-in for Postgres.

See [ROADMAP.md](./ROADMAP.md) for what's intentionally left as next steps.
