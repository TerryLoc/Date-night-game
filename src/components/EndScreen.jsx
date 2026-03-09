import Header from "./Header";
import ReflectionLog from "./ReflectionLog";

export default function EndScreen({ log, onRestart }) {
  return (
    <div className="app-wrap">
      <div className="app-inner">
        <Header />

        <div className="end">
          <span className="end__emoji" role="img" aria-label="Celebration">
            🥂
          </span>
          <h2 className="end__heading">What a beautiful evening.</h2>
          <p className="end__text">
            You two just shared {log.length} question{log.length !== 1 ? "s" : ""}{" "}
            together, exploring the five needs that shape who you are. That is
            not nothing — that is intimacy in action.
          </p>
          <p className="end__text" style={{ fontStyle: "italic" }}>
            Glasser believed that every conflict, distance, or joy in a
            relationship comes down to how well two people understand each
            other&apos;s worlds. Tonight, you looked into each other&apos;s
            worlds.
          </p>
        </div>

        <ReflectionLog log={log} title="Your Evening Together" />

        <div className="btn-row" style={{ marginTop: 28 }}>
          <button className="btn btn--gold" onClick={onRestart}>
            Play Again 🌹
          </button>
        </div>
      </div>
    </div>
  );
}
