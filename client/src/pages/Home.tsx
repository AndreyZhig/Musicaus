import { useState } from "react";
import WelcomeScreen from "@/components/WelcomeScreen";
import PlayerSetup from "@/components/PlayerSetup";
import GameScreen from "@/components/GameScreen";
import FinalResults from "@/components/FinalResults";

type GameState = "welcome" | "setup" | "playing" | "finished";

interface Player {
  name: string;
  score: number;
}

export default function Home() {
  const [gameState, setGameState] = useState<GameState>("welcome");
  const [players, setPlayers] = useState<Player[]>([]);

  const handleStartGame = () => {
    setGameState("setup");
  };

  const handlePlayersReady = (playerNames: string[]) => {
    const initialPlayers = playerNames.map((name) => ({
      name,
      score: 0,
    }));
    setPlayers(initialPlayers);
    setGameState("playing");
  };

  const handleGameEnd = (finalPlayers: Player[]) => {
    setPlayers(finalPlayers);
    setGameState("finished");
  };

  const handlePlayAgain = () => {
    setPlayers([]);
    setGameState("welcome");
  };

  return (
    <>
      {gameState === "welcome" && <WelcomeScreen onStart={handleStartGame} />}
      {gameState === "setup" && <PlayerSetup onStartGame={handlePlayersReady} />}
      {gameState === "playing" && (
        <GameScreen players={players} onGameEnd={handleGameEnd} />
      )}
      {gameState === "finished" && (
        <FinalResults players={players} onPlayAgain={handlePlayAgain} />
      )}
    </>
  );
}
