import { useState } from "react";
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
  onGameEnd: (players: Player[]) => void;
}

export default function GameScreen({ players: initialPlayers, onGameEnd }: GameScreenProps) {
  const [players, setPlayers] = useState(initialPlayers);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [round, setRound] = useState(1);
  const [showResults, setShowResults] = useState(false);
  const [guesses, setGuesses] = useState<PlayerGuess[]>([]);
  const [allGuessesSubmitted, setAllGuessesSubmitted] = useState(false);
  
  const currentSong = {
    title: "Группа Крови",
    artist: "Кино",
    year: 1988,
  };

  const handleGuessSubmit = (guess: { year: number; title?: string; artist?: string }) => {
    const currentPlayer = players[currentPlayerIndex];
    const yearDifference = Math.abs(guess.year - currentSong.year);
    
    let pointsEarned = 0;
    if (guess.year === currentSong.year && guess.title === currentSong.title && guess.artist === currentSong.artist) {
      pointsEarned = 3;
    }

    const newGuess: PlayerGuess = {
      playerName: currentPlayer.name,
      year: guess.year,
      title: guess.title,
      artist: guess.artist,
      pointsEarned,
      yearDifference,
    };

    const updatedGuesses = [...guesses, newGuess];
    setGuesses(updatedGuesses);

    if (currentPlayerIndex < players.length - 1) {
      setCurrentPlayerIndex(currentPlayerIndex + 1);
    } else {
      setAllGuessesSubmitted(true);
      calculateScores(updatedGuesses);
    }
  };

  const calculateScores = (allGuesses: PlayerGuess[]) => {
    const closestGuess = [...allGuesses].sort((a, b) => a.yearDifference - b.yearDifference)[0];
    
    const updatedPlayers = players.map((player) => {
      const playerGuess = allGuesses.find((g) => g.playerName === player.name);
      if (!playerGuess) return player;

      let points = playerGuess.pointsEarned;
      if (playerGuess === closestGuess && points === 0) {
        points = 1;
        playerGuess.pointsEarned = 1;
      }

      return {
        ...player,
        score: player.score + points,
      };
    });

    setPlayers(updatedPlayers);
    setShowResults(true);
  };

  const handleNextRound = () => {
    if (round >= 5) {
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
            Раунд {round}/5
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
