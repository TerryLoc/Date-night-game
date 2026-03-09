export default function TurnIndicator({ name1, name2, currentPlayer }) {
  return (
    <div className="turn-row" aria-label={`It is ${currentPlayer === 1 ? name1 : name2}'s turn`}>
      <div className={`turn-pill turn-pill--p1 ${currentPlayer === 1 ? "turn-pill--active" : ""}`}>
        {name1}
      </div>
      <div className="turn-label">takes the card</div>
      <div className={`turn-pill turn-pill--p2 ${currentPlayer === 2 ? "turn-pill--active" : ""}`}>
        {name2}
      </div>
    </div>
  );
}
