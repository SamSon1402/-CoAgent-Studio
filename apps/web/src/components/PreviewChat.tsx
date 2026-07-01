import { useState } from 'react';
import type { AgentConfig } from '@coagent/shared';
import { preview } from '../api.js';

interface Msg { role: 'user' | 'agent'; text: string; }

export function PreviewChat({ agentId, config }: { agentId: string; config: AgentConfig }) {
  const [messages, setMessages] = useState<Msg[]>([
    { role: 'agent', text: 'Hi Jane — how can I help with your Acme order today?' },
  ]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);

  const send = async () => {
    const text = input.trim();
    if (!text || busy) return;
    setInput('');
    setMessages((m) => [...m, { role: 'user', text }]);
    setBusy(true);
    try {
      // config is sent implicitly via the stored agent; the preview reads the
      // latest saved state so it always reflects the current rules & tone.
      const res = await preview(agentId, text);
      setMessages((m) => [...m, { role: 'agent', text: res.reply }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="chat">
      <div className="messages">
        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.role}`}>{m.text}</div>
        ))}
        {busy && <div className="msg agent typing">…</div>}
      </div>
      <div className="composer">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="Message the agent as a customer…"
        />
        <button onClick={send} disabled={busy}>Send</button>
      </div>
      <p className="hint">Reflecting {config.rules.length} rules · edit them and re-ask.</p>
    </div>
  );
}
