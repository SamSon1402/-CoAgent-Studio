import type { AgentConfig, ConfigPatch, PreviewResponse } from '@coagent/shared';

export async function fetchAgent(id: string): Promise<AgentConfig> {
  const res = await fetch(`/api/agents/${id}`);
  if (!res.ok) throw new Error('failed_to_load_agent');
  return res.json();
}

export async function saveAgent(id: string, patch: ConfigPatch): Promise<AgentConfig> {
  const res = await fetch(`/api/agents/${id}`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(patch),
  });
  if (!res.ok) throw new Error('failed_to_save_agent');
  return res.json();
}

export async function preview(id: string, message: string): Promise<PreviewResponse> {
  const res = await fetch(`/api/agents/${id}/preview`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ message }),
  });
  if (!res.ok) throw new Error('preview_failed');
  return res.json();
}
