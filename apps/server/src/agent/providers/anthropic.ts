import type { Complete } from './types.js';
import { config } from '../../config.js';

/**
 * Minimal Anthropic Messages API call. Kept dependency-free (native fetch) on
 * purpose; in production this would use the official SDK with retries + tracing.
 */
export const anthropicComplete: Complete = async ({ system, message }) => {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': config.anthropicKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: config.anthropicModel,
      max_tokens: 400,
      system,
      messages: [{ role: 'user', content: message }],
    }),
  });

  if (!res.ok) throw new Error(`anthropic_error_${res.status}`);
  const data = (await res.json()) as { content: Array<{ type: string; text?: string }> };
  return data.content
    .filter((b) => b.type === 'text')
    .map((b) => b.text ?? '')
    .join('')
    .trim();
};
