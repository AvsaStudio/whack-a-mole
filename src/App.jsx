import { GameProvider, useGame } from "./context/GameContext";
import WelcomeScreen from "./components/WelcomeScreen";
import GameBoard from "./components/GameBoard";
function AppContent() {
  const { isPlaying } = useGame();

  return isPlaying ? <GameBoard /> : <WelcomeScreen />;
}

export default function App() {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
}
