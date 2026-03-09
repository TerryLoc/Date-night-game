import { MODES } from "../data/modes";
import { useTimer } from "../hooks/useTimer";
import Header from "./Header";
import NeedsBar from "./NeedsBar";
import StatusBar from "./StatusBar";
import TurnIndicator from "./TurnIndicator";
import QuestionCard from "./QuestionCard";
import Timer from "./Timer";
import ReflectionLog from "./ReflectionLog";

export default function GameScreen({
  mode,
  round,
  totalRounds,
  currentPlayer,
  name1,
  name2,
  question,
  note,
  setNote,
  log,
  onNext,
  onSkip,
}) {
  const { secs, running, urgent, start, reset } = useTimer(MODES[mode].secs);

  function handleNext() {
    reset();
    onNext();
  }

  function handleSkip() {
    reset();
    onSkip();
  }

  const answerer = currentPlayer === 1 ? name1 : name2;
  const partner = currentPlayer === 1 ? name2 : name1;
  const isLastRound = round >= totalRounds;

  return (
    <div className="app-wrap">
      <div className="app-inner">
        <Header />

        <NeedsBar activeNeed={question?.need} />

        <StatusBar
          round={round}
          totalRounds={totalRounds}
          logCount={log.length}
          mode={mode}
        />

        <TurnIndicator
          name1={name1}
          name2={name2}
          currentPlayer={currentPlayer}
        />

        {question && (
          <QuestionCard
            question={question}
            answererName={answerer}
            partnerName={partner}
          />
        )}

        <Timer secs={secs} running={running} urgent={urgent} onToggle={start} />

        <textarea
          className="notes-input"
          placeholder="Jot a reflection or note about this answer (optional)..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          aria-label="Reflection notes"
        />

        <div className="btn-row">
          <button className="btn btn--primary" onClick={handleNext}>
            {isLastRound ? "Finish Evening 🌙" : "Next Card →"}
          </button>
          <button className="btn btn--secondary" onClick={handleSkip}>
            Different Question
          </button>
        </div>

        <ReflectionLog log={log} title="Tonight's Reflections" reverse />
      </div>
    </div>
  );
}
