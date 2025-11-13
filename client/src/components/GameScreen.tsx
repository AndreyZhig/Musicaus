import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import SongCard from "./SongCard";
import AudioPlayer from "./AudioPlayer";
import GuessInputs from "./GuessInputs";
import Scoreboard from "./Scoreboard";
import RoundResults from "./RoundResults";
import { Badge } from "./ui/badge";
import { Users } from "lucide-react";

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

interface PlayerGuess {
  playerName: string;
  year: number;
  title?: string;
  artist?: string;
  pointsEarned: number;
  yearDifference: number;
}

interface GameScreenProps {
  players: Player[];
  songs: Song[];
  onGameEnd: (players: Player[]) => void;
}

export default function GameScreen({ players: initialPlayers, songs, onGameEnd }: GameScreenProps) {
  const [players, setPlayers] = useState(initialPlayers);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [round, setRound] = useState(1);
  const [showResults, setShowResults] = useState(false);
  const [guesses, setGuesses] = useState<PlayerGuess[]>([]);
  const [allGuessesSubmitted, setAllGuessesSubmitted] = useState(false);
  
  const currentSong = songs[round - 1] || songs[0];

  const calculateScoresMutation = useMutation({
    mutationFn: async (data: {
      songId: string;
      correctAnswer: { year: number; title: string; artist: string };
      guesses: Array<{ playerName: string; year: number; title?: string; artist?: string }>;
    }) => {
      const response = await apiRequest("POST", "/api/game/calculate-scores", data);
      return response.json();
    },
    onSuccess: (data: { results: PlayerGuess[] }) => {
      setGuesses(data.results);
      
      const updatedPlayers = players.map((player) => {
        const playerGuess = data.results.find((g) => g.playerName === player.name);
        if (!playerGuess) return player;

        return {
          ...player,
          score: player.score + playerGuess.pointsEarned,
        };
      });

      setPlayers(updatedPlayers);
      setShowResults(true);
    },
  });

  const handleGuessSubmit = (guess: { year: number; title?: string; artist?: string }) => {
    const currentPlayer = players[currentPlayerIndex];

    const newGuess = {
      playerName: currentPlayer.name,
      year: guess.year,
      title: guess.title,
      artist: guess.artist,
    };

    const updatedGuesses = [...guesses, newGuess as PlayerGuess];
    setGuesses(updatedGuesses);

    if (currentPlayerIndex < players.length - 1) {
      setCurrentPlayerIndex(currentPlayerIndex + 1);
    } else {
      setAllGuessesSubmitted(true);
      
      const allPlayerGuesses = [...guesses, newGuess].map((g) => ({
        playerName: g.playerName,
        year: g.year,
        title: g.title,
        artist: g.artist,
      }));

      calculateScoresMutation.mutate({
        songId: currentSong.id,
        correctAnswer: {
          year: currentSong.year,
          title: currentSong.title,
          artist: currentSong.artist,
        },
        guesses: allPlayerGuesses,
      });
    }
  };

  const handleNextRound = () => {
    if (round >= songs.length) {
      onGameEnd(players);
    } else {
      setRound(round + 1);
      setCurrentPlayerIndex(0);
      setGuesses([]);
      setAllGuessesSubmitted(false);
      setShowResults(false);
    }
  };

  const currentPlayer = players[currentPlayerIndex];

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="text-lg px-4 py-2">
            Раунд {round}/{songs.length}
          </Badge>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="w-5 h-5" />
            <span className="font-medium">{players.length} игроков</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {!showResults && (
              <div className="text-center">
                <Badge variant="default" className="text-lg px-6 py-2 mb-4">
                  Ход: {currentPlayer.name}
                </Badge>
              </div>
            )}

            <div className="max-w-md mx-auto">
              <SongCard revealed={showResults} song={showResults ? currentSong : undefined} />
            </div>

            <div className="max-w-md mx-auto">
              <AudioPlayer duration={30} />
            </div>

            {!showResults && !allGuessesSubmitted && (
              <div className="max-w-md mx-auto">
                <GuessInputs
                  playerName={currentPlayer.name}
                  onSubmit={handleGuessSubmit}
                />
              </div>
            )}

            {showResults && (
              <RoundResults
                correctAnswer={currentSong}
                guesses={guesses}
                onNextRound={handleNextRound}
              />
            )}
          </div>

          <div>
            <Scoreboard
              players={players.map((p, i) => ({
                ...p,
                isCurrentTurn: !showResults && i === currentPlayerIndex,
              }))}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
