import { MODES } from "../data/modes";

export default function StatusBar({ round, totalRounds, logCount, mode }) {
  return (
    <div className="status-bar" role="status" aria-label="Game progress">
      <div className="status-item">
        <div className="status-label">Round</div>
        <div className="status-value">
          {round} / {totalRounds}
        </div>
      </div>
      <div className="status-item">
        <div className="status-label">Shared</div>
        <div className="status-value">{logCount}</div>
      </div>
      <div className="status-item">
        <div className="status-label">Mode</div>
        <div className="status-value status-value--small">{MODES[mode].label}</div>
      </div>
    </div>
  );
}
