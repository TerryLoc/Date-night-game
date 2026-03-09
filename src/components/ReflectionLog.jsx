import { NEED_META } from "../data/needs";

export default function ReflectionLog({ log, title, reverse }) {
  if (log.length === 0) return null;

  const entries = reverse ? [...log].reverse() : log;

  return (
    <section className="log" aria-label="Reflection log">
      <h2 className="log__title">📖 {title}</h2>
      {entries.map((entry, i) => (
        <div key={i} className="log__entry">
          <div className="log__meta">
            {NEED_META[entry.need].label} — Round {entry.round}
          </div>
          <div className="log__question">{entry.q}</div>
          {entry.note && <div className="log__answer">💬 {entry.note}</div>}
        </div>
      ))}
    </section>
  );
}
