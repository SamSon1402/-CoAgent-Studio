import type { AgentConfig, PreviewResponse } from '@coagent/shared';
import { buildSystemPrompt } from './prompt.js';
import { anthropicComplete } from './providers/anthropic.js';
import { mockComplete } from './providers/mock.js';
import { usingLLM } from '../config.js';

/**
 * Generates a preview reply for the current agent config.
 * Uses the Anthropic provider when a key is present, otherwise a deterministic
 * mock so the app runs end-to-end with no credentials.
 */
export async function generateReply(config: AgentConfig, message: string): Promise<PreviewResponse> {
  const system = buildSystemPrompt(config);
  const complete = usingLLM() ? anthropicComplete : mockComplete;

  const reply = await complete({ system, message, config });

  // Naive attribution for the UI: which rules plausibly influenced the reply.
  const usedRuleIds = config.rules
    .filter((r) => overlaps(r.text, message) || overlaps(r.text, reply))
    .map((r) => r.id);

  return { reply, usedRuleIds };
}

function overlaps(a: string, b: string): boolean {
  const words = new Set(a.toLowerCase().match(/[a-z]{4,}/g) ?? []);
  return (b.toLowerCase().match(/[a-z]{4,}/g) ?? []).some((w) => words.has(w));
}
