import { NEED_META } from "../data/needs";
import { MODES } from "../data/modes";
import Header from "./Header";

export default function SetupScreen({ p1, p2, setP1, setP2, mode, setMode, onStart }) {
  return (
    <div className="app-wrap">
      <div className="app-inner">
        <Header />

        {/* Intro card */}
        <div className="card">
          <p className="card__body" style={{ marginBottom: 16 }}>
            This game uses Glasser&apos;s <strong>five basic needs</strong> to
            spark honest, warm conversation. Answer with your heart — there are
            no wrong answers here.
          </p>
          <div>
            {Object.entries(NEED_META).map(([key, meta]) => (
              <div key={key} className="need-row">
                <div className="need-dot" style={{ background: meta.color }} />
                <div>
                  <strong>{meta.label}</strong> — {meta.description}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Names */}
        <div className="name-wrap">
          {[
            { label: "Your Name", value: p1, set: setP1, placeholder: "e.g. Alex" },
            { label: "Their Name", value: p2, set: setP2, placeholder: "e.g. Jordan" },
          ].map(({ label, value, set, placeholder }) => (
            <div key={label} className="name-field">
              <label className="name-label">{label}</label>
              <input
                className="name-input"
                value={value}
                onChange={(e) => set(e.target.value)}
                placeholder={placeholder}
                maxLength={20}
                aria-label={label}
              />
            </div>
          ))}
        </div>

        {/* Mode picker */}
        <div className="mode-heading">Choose your evening:</div>
        <div className="mode-row" role="radiogroup" aria-label="Game mode">
          {Object.entries(MODES).map(([key, m]) => (
            <button
              key={key}
              className={`mode-btn ${mode === key ? "mode-btn--active" : ""}`}
              onClick={() => setMode(key)}
              role="radio"
              aria-checked={mode === key}
            >
              {m.label}
              <span className="mode-btn__desc">{m.desc}</span>
            </button>
          ))}
        </div>

        {/* Start button */}
        <div className="btn-row">
          <button className="btn btn--primary" onClick={onStart}>
            Begin Our Evening ✨
          </button>
        </div>
      </div>
    </div>
  );
}
