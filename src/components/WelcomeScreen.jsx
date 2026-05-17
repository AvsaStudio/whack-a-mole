import { useGame } from "../context/GameContext";

export default function WelcomeScreen() {
  const { startGame } = useGame();

  return (
    <main>
      <h1>Whack a Mole</h1>

      <p>
        Click the mole when it appears.Each successful whack gives you one
        point.Press restart anytime to return to this screen.
      </p>

      <button onClick={startGame}>Play</button>
    </main>
  );
}
