import type { AgentConfig } from '@coagent/shared';

/**
 * Turns a collaborative agent config into a system prompt. This is the core of
 * the product: the config the team edits *is* the agent's behaviour.
 */
export function buildSystemPrompt(config: AgentConfig): string {
  const lines: string[] = [config.instructions.trim()];

  if (config.rules.length) {
    lines.push('\nBehaviour rules:');
    config.rules.forEach((r, i) => lines.push(`${i + 1}. ${r.text}`));
  }

  const t = config.tone;
  const tone: string[] = [];
  tone.push(t.playful ? 'Voice: playful and warm.' : 'Voice: professional and warm.');
  if (t.concise) tone.push('Keep replies to 1–2 sentences.');
  if (t.emoji) tone.push('A single tasteful emoji is allowed.');
  if (t.escalate) tone.push('If the customer is upset or asks for a human, offer to loop one in.');
  if (t.ontopic) tone.push('Only discuss Acme orders and products; politely redirect anything else.');
  lines.push('\n' + tone.join(' '));

  return lines.join('\n');
}
