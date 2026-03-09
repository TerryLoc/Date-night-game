export default function Timer({ secs, running, urgent, onToggle }) {
  const display = running || secs > 0 ? (secs === 0 ? "⏰" : secs) : "▶";

  return (
    <div className="timer">
      <button
        className={`timer__circle ${urgent ? "timer__circle--urgent" : ""}`}
        onClick={onToggle}
        aria-label={running ? `${secs} seconds remaining, click to pause` : "Start timer"}
      >
        {display}
      </button>
      <div className="timer__hint">
        {running ? "seconds remaining" : "tap to start timer"}
      </div>
    </div>
  );
}
