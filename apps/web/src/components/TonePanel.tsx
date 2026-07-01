import type { Tone, ToneKey } from '@coagent/shared';

const LABELS: Record<ToneKey, string> = {
  playful: 'Playful voice',
  emoji: 'Use emoji',
  concise: 'Keep it concise',
  escalate: 'Escalate hard cases',
  ontopic: 'Stay on topic',
};

interface Props {
  tone: Tone;
  onChange: (tone: Tone) => void;
}

export function TonePanel({ tone, onChange }: Props) {
  return (
    <div className="tone">
      <h3>Tone &amp; guardrails</h3>
      {(Object.keys(LABELS) as ToneKey[]).map((key) => (
        <button
          key={key}
          className={tone[key] ? 'chip on' : 'chip'}
          onClick={() => onChange({ ...tone, [key]: !tone[key] })}
        >
          {LABELS[key]}
        </button>
      ))}
    </div>
  );
}
