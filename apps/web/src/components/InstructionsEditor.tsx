interface Props {
  value: string;
  onChange: (next: string) => void;
}

export function InstructionsEditor({ value, onChange }: Props) {
  return (
    <textarea
      className="instructions"
      value={value}
      spellCheck={false}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Describe what this agent should do…"
    />
  );
}
