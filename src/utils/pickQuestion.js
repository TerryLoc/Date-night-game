import { QUESTIONS } from "../data/questions";

/**
 * Pick a random question index that hasn't been used yet.
 * Falls back to the full pool if all have been seen.
 */
export function pickQuestion(usedIndexes) {
  const available = QUESTIONS.map((_, i) => i).filter(
    (i) => !usedIndexes.includes(i),
  );

  const pool = available.length > 0 ? available : QUESTIONS.map((_, i) => i);
  return pool[Math.floor(Math.random() * pool.length)];
}
