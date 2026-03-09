import { NEED_META } from "../data/needs";

export default function QuestionCard({ question, answererName, partnerName }) {
  const meta = NEED_META[question.need];

  return (
    <article
      className="q-card"
      style={{
        background: meta.bg,
        borderTopColor: meta.color,
        borderLeftColor: `${meta.color}33`,
        borderRightColor: `${meta.color}33`,
        borderBottomColor: `${meta.color}33`,
      }}
    >
      <div className="q-card__tag" style={{ background: meta.color }}>
        {meta.label}
      </div>
      <span className="q-card__emoji" role="img" aria-hidden="true">
        {question.emoji}
      </span>
      <div className="q-card__question">{question.q}</div>
      <div className="q-card__prompt">{question.prompt}</div>
      <div className="q-card__who">
        🎙 {answererName} answers — then invite {partnerName} to share
      </div>
    </article>
  );
}
