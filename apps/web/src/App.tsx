import { useCollab } from './hooks/useCollab.js';
import { InstructionsEditor } from './components/InstructionsEditor.js';
import { RulesPanel } from './components/RulesPanel.js';
import { TonePanel } from './components/TonePanel.js';
import { PreviewChat } from './components/PreviewChat.js';
import { PresenceBar } from './components/PresenceBar.js';

export function App({ agentId }: { agentId: string }) {
  const { config, peers, me, patch } = useCollab(agentId);

  if (!config) return <div className="loading">Connecting to {agentId}…</div>;

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">CoAgent-Studio</div>
        <PresenceBar peers={peers} me={me} />
      </header>

      <main className="grid">
        <section className="panel">
          <h2>Agent instructions</h2>
          <InstructionsEditor
            value={config.instructions}
            onChange={(instructions) => patch({ instructions })}
          />
          <RulesPanel rules={config.rules} onChange={(rules) => patch({ rules })} />
          <TonePanel tone={config.tone} onChange={(tone) => patch({ tone })} />
        </section>

        <section className="panel">
          <h2>Live preview</h2>
          <PreviewChat agentId={agentId} config={config} />
        </section>
      </main>
    </div>
  );
}
