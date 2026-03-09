import { NEED_META } from "../data/needs";

export default function NeedsBar({ activeNeed }) {
  return (
    <div className="needs-bar" role="list" aria-label="Question categories">
      {Object.entries(NEED_META).map(([key, meta]) => {
        const isActive = activeNeed === key;
        return (
          <div
            key={key}
            role="listitem"
            className={`needs-bar__pill ${isActive ? "needs-bar__pill--active" : ""}`}
            style={isActive ? { background: meta.color } : undefined}
          >
            {meta.label}
          </div>
        );
      })}
    </div>
  );
}
