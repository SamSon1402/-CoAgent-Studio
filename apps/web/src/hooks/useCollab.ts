import { useEffect, useRef, useState } from 'react';
import type { AgentConfig, ConfigPatch, Presence, ServerMessage } from '@coagent/shared';

const ME: Presence = { id: crypto.randomUUID(), name: 'You', color: '#6D5AE6' };

/**
 * Connects to the collaboration room for an agent, keeps the config in sync,
 * and exposes a `patch()` that both updates locally and broadcasts to peers.
 */
export function useCollab(agentId: string) {
  const [config, setConfig] = useState<AgentConfig | null>(null);
  const [peers, setPeers] = useState<Presence[]>([]);
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const socket = new WebSocket(`ws://${location.host}/collab`);
    socketRef.current = socket;

    socket.onopen = () => socket.send(JSON.stringify({ type: 'join', room: agentId, user: ME }));
    socket.onmessage = (ev) => {
      const msg = JSON.parse(ev.data) as ServerMessage;
      if (msg.type === 'sync') setConfig(msg.config);
      if (msg.type === 'presence') setPeers(msg.users);
      if (msg.type === 'patch') setConfig((c) => (c ? { ...c, ...msg.patch } : c));
    };

    return () => socket.close();
  }, [agentId]);

  const patch = (p: ConfigPatch) => {
    setConfig((c) => (c ? { ...c, ...p } : c));
    socketRef.current?.send(JSON.stringify({ type: 'patch', room: agentId, patch: p, from: ME.id }));
  };

  return { config, peers, me: ME, patch };
}
