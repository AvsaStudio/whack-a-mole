import { useGame } from "../context/GameContext";
import Hole from "./Hole";
import ScoreBoard from "./ScoreBoard";

export default function GameBoard() {
  const { holeCount } = useGame();

  const holes = Array.from({ length: holeCount });

  return (
    <main className="game-board">
      <ScoreBoard />

      <section className="holes">
        {holes.map((_, index) => (
          <Hole key={index} index={index} />
        ))}
      </section>
    </main>
  );
}
