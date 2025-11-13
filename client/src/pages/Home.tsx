import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import WelcomeScreen from "@/components/WelcomeScreen";
import PlayerSetup from "@/components/PlayerSetup";
import GameScreen from "@/components/GameScreen";
import FinalResults from "@/components/FinalResults";

type GameState = "welcome" | "setup" | "playing" | "finished";

interface Player {
  name: string;
  score: number;
}

interface Song {
  id: string;
  title: string;
  artist: string;
  year: number;
  audioUrl: string | null;
}

export default function Home() {
  const [gameState, setGameState] = useState<GameState>("welcome");
  const [players, setPlayers] = useState<Player[]>([]);
  const [songs, setSongs] = useState<Song[]>([]);

  const { data: fetchedSongs, isLoading } = useQuery<Song[]>({
    queryKey: ["/api/songs/random"],
    queryFn: async () => {
      const response = await fetch("/api/songs/random?count=5");
      if (!response.ok) throw new Error("Failed to fetch songs");
      return response.json();
    },
    enabled: gameState === "playing" && songs.length === 0,
  });

  useEffect(() => {
    if (fetchedSongs && songs.length === 0) {
      setSongs(fetchedSongs);
    }
  }, [fetchedSongs, songs.length]);

  const handleStartGame = () => {
    setGameState("setup");
  };

  const handlePlayersReady = (playerNames: string[]) => {
    const initialPlayers = playerNames.map((name) => ({
      name,
      score: 0,
    }));
    setPlayers(initialPlayers);
    setSongs([]);
    setGameState("playing");
  };

  const handleGameEnd = (finalPlayers: Player[]) => {
    setPlayers(finalPlayers);
    setGameState("finished");
  };

  const handlePlayAgain = () => {
    setPlayers([]);
    setSongs([]);
    setGameState("welcome");
  };

  if (gameState === "playing" && (isLoading || songs.length === 0)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-lg text-muted-foreground">Загрузка песен...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {gameState === "welcome" && <WelcomeScreen onStart={handleStartGame} />}
      {gameState === "setup" && <PlayerSetup onStartGame={handlePlayersReady} />}
      {gameState === "playing" && (
        <GameScreen players={players} songs={songs} onGameEnd={handleGameEnd} />
      )}
      {gameState === "finished" && (
        <FinalResults players={players} onPlayAgain={handlePlayAgain} />
      )}
    </>
  );
}
