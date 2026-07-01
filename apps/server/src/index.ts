import http from 'node:http';
import express from 'express';
import cors from 'cors';
import { config } from './config.js';
import { agentsRouter } from './routes/agents.js';
import { attachCollab } from './realtime/collab.js';

const app = express();
app.use(cors({ origin: config.corsOrigin }));
app.use(express.json());

app.get('/health', (_req, res) => res.json({ ok: true }));
app.use('/api/agents', agentsRouter);

const server = http.createServer(app);

// Real-time collaboration lives on the same HTTP server, upgraded to WebSocket.
attachCollab(server);

server.listen(config.port, () => {
  // eslint-disable-next-line no-console
  console.log(`coagent-server listening on :${config.port}`);
});
