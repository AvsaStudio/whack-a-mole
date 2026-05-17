import { useGame } from "../context/GameContext";

export default function ScoreBoard() {
  const { score, restartGame } = useGame();

  return (
    <header className="scoreBoard">
      <p>Score: {score}</p>
      <button onClick={restartGame}>Restart</button>
    </header>
  );
}
