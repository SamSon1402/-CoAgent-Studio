/**
 * Shared, typed contracts between the web client and the server.
 * Keeping the wire types in one package prevents client/server drift.
 */

export type ToneKey = 'playful' | 'emoji' | 'concise' | 'escalate' | 'ontopic';
export type Tone = Record<ToneKey, boolean>;

export interface Rule {
  id: string;
  text: string;
}

export interface AgentConfig {
  id: string;
  name: string;
  instructions: string;
  rules: Rule[];
  tone: Tone;
  updatedAt: string; // ISO-8601
}

/** REST: POST /api/agents/:id/preview */
export interface PreviewRequest {
  message: string;
  config: AgentConfig;
}
export interface PreviewResponse {
  reply: string;
  usedRuleIds: string[];
}

/** A collaborator currently editing an agent. */
export interface Presence {
  id: string;
  name: string;
  color: string;
}

/** Realtime protocol carried over the WebSocket, one room per agent. */
export type ClientMessage =
  | { type: 'join'; room: string; user: Presence }
  | { type: 'patch'; room: string; patch: ConfigPatch; from: string };

export type ServerMessage =
  | { type: 'sync'; config: AgentConfig }
  | { type: 'presence'; users: Presence[] }
  | { type: 'patch'; patch: ConfigPatch; from: string };

export type ConfigPatch = Partial<Pick<AgentConfig, 'instructions' | 'rules' | 'tone'>>;

export const DEFAULT_TONE: Tone = {
  playful: false,
  emoji: false,
  concise: true,
  escalate: true,
  ontopic: true,
};
