import { useState } from 'react';
import type { Rule } from '@coagent/shared';

interface Props {
  rules: Rule[];
  onChange: (rules: Rule[]) => void;
}

export function RulesPanel({ rules, onChange }: Props) {
  const [draft, setDraft] = useState('');

  const add = () => {
    const text = draft.trim();
    if (!text) return;
    onChange([...rules, { id: crypto.randomUUID(), text }]);
    setDraft('');
  };

  const remove = (id: string) => onChange(rules.filter((r) => r.id !== id));

  return (
    <div className="rules">
      <h3>Behaviour rules</h3>
      <ul>
        {rules.map((r, i) => (
          <li key={r.id}>
            <span className="num">{String(i + 1).padStart(2, '0')}</span>
            <span>{r.text}</span>
            <button onClick={() => remove(r.id)} aria-label="Remove rule">✕</button>
          </li>
        ))}
      </ul>
      <div className="add">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && add()}
          placeholder="Add a rule…"
        />
        <button onClick={add}>Add</button>
      </div>
    </div>
  );
}
