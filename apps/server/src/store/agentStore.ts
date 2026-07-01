import type { AgentConfig } from '@coagent/shared';
import { DEFAULT_TONE } from '@coagent/shared';

/**
 * Persistence boundary. The in-memory implementation is the default so the
 * project runs with zero infra; swap in PrismaAgentStore (see prisma/schema.prisma)
 * for Postgres without touching the routes.
 */
export interface AgentStore {
  get(id: string): Promise<AgentConfig | null>;
  save(config: AgentConfig): Promise<AgentConfig>;
}

const seed = (id: string): AgentConfig => ({
  id,
  name: 'Acme Support',
  instructions:
    'You are the customer support agent for Acme, a premium sunglasses brand. ' +
    'Help with orders, refunds and product questions. Be warm and resolve quickly.',
  rules: [
    { id: 'r1', text: 'Address customers by first name when known.' },
    { id: 'r2', text: 'Never promise a refund over €200 without human approval.' },
  ],
  tone: DEFAULT_TONE,
  updatedAt: new Date().toISOString(),
});

export class InMemoryAgentStore implements AgentStore {
  private map = new Map<string, AgentConfig>();

  async get(id: string): Promise<AgentConfig | null> {
    if (!this.map.has(id)) this.map.set(id, seed(id));
    return this.map.get(id) ?? null;
  }

  async save(config: AgentConfig): Promise<AgentConfig> {
    const next = { ...config, updatedAt: new Date().toISOString() };
    this.map.set(config.id, next);
    return next;
  }
}

// TODO: PrismaAgentStore — persist AgentConfig + append a Revision row per save
// so the editor can show version history. Interface stays identical.

export const store: AgentStore = new InMemoryAgentStore();
