import type { Complete } from './types.js';

/**
 * Deterministic fallback that reads the same config the LLM would, so the
 * preview visibly reacts to rule/tone edits without any API key.
 */
export const mockComplete: Complete = async ({ message, config }) => {
  const t = config.tone;
  const text = message.toLowerCase();
  const rules = config.rules.map((r) => r.text.toLowerCase()).join(' ');
  const hello = rules.includes('first name') ? 'Hi Jane, ' : 'Hi there, ';

  const onTopic = /order|refund|sunglass|ship|deliver|return|item|product|discount|scratch|late/.test(text);
  if (t.ontopic && !onTopic) {
    return `${hello}I can only help with your Acme orders and products. Anything I can sort out there?`;
  }

  let body: string;
  if (/refund|scratch|damag|broken/.test(text)) {
    body = "I'm sorry the glasses arrived damaged — I've started a full refund and a return label.";
    if (rules.includes('shipping')) body += ' Shipping on your replacement is waived.';
  } else if (/late|track|ship|deliver/.test(text)) {
    body = "Your order is in transit and running behind — I'm sorry about the wait. Here's live tracking.";
  } else {
    body = 'Happy to help — what is your order number so I can pull up the full history?';
  }

  let reply = hello + body;
  if (t.concise) reply = reply.split('. ').slice(0, 2).join('. ');
  if (t.emoji) reply += ' 🙂';
  return reply;
};
