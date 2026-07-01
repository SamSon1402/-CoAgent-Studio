# Roadmap

This repo is a focused MVP that demonstrates the core loop end-to-end. Deliberately
scoped-out next steps, roughly in priority order:

1. **CRDT editing (Yjs).** The current room broadcasts last-write-wins patches. Real
   concurrent editing of the instructions text wants a CRDT to merge without conflicts.
2. **PrismaAgentStore + revisions.** Persist agents to Postgres and append a `Revision`
   on every save to power version history and rollback (schema already modelled).
3. **Streaming preview.** Stream the Anthropic response token-by-token over SSE.
4. **Auth & workspaces.** Multi-tenant orgs, roles (owner / editor), and per-room access.
5. **Tests.** Vitest for the prompt builder + rules attribution; Playwright for the
   two-tab collaboration flow.
6. **Observability.** Structured logs + request tracing around provider calls.
