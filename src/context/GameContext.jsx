import { createContext, useContext, useState } from "react";

const GameContext = createContext();

export function GameProvider({ children }) {
  const holeCount = 9;
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [moleIndex, setMoleIndex] = useState(0);

  function getRandomHole() {
    return Math.floor(Math.random() * holeCount);
  }

  function startGame() {
    setScore(0);
    setMoleIndex(getRandomHole());
    setIsPlaying(true);
  }

  function restartGame() {
    setIsPlaying(false);
  }

  function whackMole() {
    setScore((currentScore) => currentScore + 1);
    setMoleIndex(getRandomHole());
  }

  return (
    <GameContext.Provider
      value={{
        holeCount,
        isPlaying,
        score,
        moleIndex,
        startGame,
        restartGame,
        whackMole,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  return useContext(GameContext);
}
