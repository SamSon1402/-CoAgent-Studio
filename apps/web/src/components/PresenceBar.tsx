import type { Presence } from '@coagent/shared';

export function PresenceBar({ peers, me }: { peers: Presence[]; me: Presence }) {
  const everyone = peers.length ? peers : [me];
  return (
    <div className="presence" title={`${everyone.length} editing`}>
      {everyone.map((p) => (
        <span key={p.id} className="avatar" style={{ background: p.color }}>
          {p.name.slice(0, 2).toUpperCase()}
        </span>
      ))}
    </div>
  );
}
