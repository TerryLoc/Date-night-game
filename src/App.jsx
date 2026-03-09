import { useState, useCallback } from "react";
import { QUESTIONS } from "./data/questions";
import { MODES } from "./data/modes";
import { pickQuestion } from "./utils/pickQuestion";
import SetupScreen from "./components/SetupScreen";
import GameScreen from "./components/GameScreen";
import EndScreen from "./components/EndScreen";

export default function App() {
  const [screen, setScreen] = useState("setup");
  const [p1, setP1] = useState("");
  const [p2, setP2] = useState("");
  const [mode, setMode] = useState("classic");
  const [round, setRound] = useState(1);
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [qIdx, setQIdx] = useState(null);
  const [usedIndexes, setUsedIndexes] = useState([]);
  const [log, setLog] = useState([]);
  const [note, setNote] = useState("");

  const name1 = p1.trim() || "Partner 1";
  const name2 = p2.trim() || "Partner 2";
  const totalRounds = MODES[mode].rounds;
  const question = qIdx !== null ? QUESTIONS[qIdx] : null;

  const startGame = useCallback(() => {
    const idx = pickQuestion([]);
    setQIdx(idx);
    setUsedIndexes([idx]);
    setRound(1);
    setCurrentPlayer(1);
    setLog([]);
    setNote("");
    setScreen("game");
  }, []);

  const nextCard = useCallback(() => {
    // Save current question + note to the log
    if (question) {
      setLog((prev) => [...prev, { ...question, round, note }]);
    }

    // Final round — go to end screen
    if (round >= totalRounds) {
      setScreen("end");
      return;
    }

    // Advance to the next card
    const newUsed = [...usedIndexes, qIdx];
    const idx = pickQuestion(newUsed);
    setQIdx(idx);
    setUsedIndexes([...newUsed, idx]);
    setNote("");
    setRound((r) => r + 1);
    setCurrentPlayer((p) => (p === 1 ? 2 : 1));
  }, [question, round, totalRounds, usedIndexes, qIdx, note]);

  const skipCard = useCallback(() => {
    const idx = pickQuestion(usedIndexes);
    setQIdx(idx);
    setUsedIndexes((prev) => [...prev, idx]);
    setNote("");
  }, [usedIndexes]);

  const restart = useCallback(() => {
    setScreen("setup");
    setRound(1);
    setCurrentPlayer(1);
    setQIdx(null);
    setUsedIndexes([]);
    setLog([]);
    setNote("");
  }, []);

  if (screen === "setup") {
    return (
      <SetupScreen
        p1={p1}
        p2={p2}
        setP1={setP1}
        setP2={setP2}
        mode={mode}
        setMode={setMode}
        onStart={startGame}
      />
    );
  }

  if (screen === "end") {
    return <EndScreen log={log} onRestart={restart} />;
  }

  return (
    <GameScreen
      mode={mode}
      round={round}
      totalRounds={totalRounds}
      currentPlayer={currentPlayer}
      name1={name1}
      name2={name2}
      question={question}
      note={note}
      setNote={setNote}
      log={log}
      onNext={nextCard}
      onSkip={skipCard}
    />
  );
}
