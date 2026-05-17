import { useGame } from "../context/GameContext";

export default function Hole({ index }) {
  const { moleIndex, whackMole } = useGame();

  const hasMole = index === moleIndex;

  function handleClick() {
    if (hasMole) {
      whackMole();
    }
  }

  return (
    <button className="hole" onClick={handleClick}>
      {hasMole && <span className="mole" />}
    </button>
  );
}
