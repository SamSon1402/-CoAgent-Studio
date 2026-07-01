import type { Server } from 'node:http';
import { WebSocketServer, WebSocket } from 'ws';
import type { ClientMessage, Presence, ServerMessage } from '@coagent/shared';
import { store } from '../store/agentStore.js';

interface Client { socket: WebSocket; room: string; user: Presence; }

/**
 * One room per agent. Config patches are broadcast to every other collaborator
 * in the room so the editor stays in sync in real time. (A production build
 * would move to CRDTs/Yjs for conflict-free concurrent edits — see ROADMAP.)
 */
export function attachCollab(server: Server): void {
  const wss = new WebSocketServer({ server, path: '/collab' });
  const rooms = new Map<string, Set<Client>>();

  const roster = (room: string): Presence[] =>
    [...(rooms.get(room) ?? [])].map((c) => c.user);

  const broadcast = (room: string, msg: ServerMessage, except?: WebSocket) => {
    for (const c of rooms.get(room) ?? []) {
      if (c.socket !== except && c.socket.readyState === WebSocket.OPEN) {
        c.socket.send(JSON.stringify(msg));
      }
    }
  };

  wss.on('connection', (socket) => {
    let self: Client | null = null;

    socket.on('message', async (raw) => {
      const msg = JSON.parse(String(raw)) as ClientMessage;

      if (msg.type === 'join') {
        self = { socket, room: msg.room, user: msg.user };
        if (!rooms.has(msg.room)) rooms.set(msg.room, new Set());
        rooms.get(msg.room)!.add(self);

        const config = await store.get(msg.room);
        if (config) socket.send(JSON.stringify({ type: 'sync', config } satisfies ServerMessage));
        broadcast(msg.room, { type: 'presence', users: roster(msg.room) });
      }

      if (msg.type === 'patch' && self) {
        const current = await store.get(msg.room);
        if (current) await store.save({ ...current, ...msg.patch });
        broadcast(msg.room, { type: 'patch', patch: msg.patch, from: msg.from }, socket);
      }
    });

    socket.on('close', () => {
      if (!self) return;
      rooms.get(self.room)?.delete(self);
      broadcast(self.room, { type: 'presence', users: roster(self.room) });
    });
  });
}
