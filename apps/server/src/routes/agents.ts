import { Router } from 'express';
import { z } from 'zod';
import type { PreviewResponse } from '@coagent/shared';
import { store } from '../store/agentStore.js';
import { generateReply } from '../agent/generateReply.js';

export const agentsRouter = Router();

agentsRouter.get('/:id', async (req, res) => {
  const config = await store.get(req.params.id);
  if (!config) return res.status(404).json({ error: 'agent_not_found' });
  return res.json(config);
});

const patchSchema = z.object({
  instructions: z.string().optional(),
  rules: z.array(z.object({ id: z.string(), text: z.string() })).optional(),
  tone: z.record(z.boolean()).optional(),
});

agentsRouter.put('/:id', async (req, res) => {
  const current = await store.get(req.params.id);
  if (!current) return res.status(404).json({ error: 'agent_not_found' });

  const parsed = patchSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'invalid_patch', issues: parsed.error.issues });

  const saved = await store.save({ ...current, ...parsed.data });
  return res.json(saved);
});

const previewSchema = z.object({ message: z.string().min(1) });

agentsRouter.post('/:id/preview', async (req, res) => {
  const config = await store.get(req.params.id);
  if (!config) return res.status(404).json({ error: 'agent_not_found' });

  const parsed = previewSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'invalid_request' });

  const result: PreviewResponse = await generateReply(config, parsed.data.message);
  return res.json(result);
});
