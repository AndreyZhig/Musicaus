import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, Medal, Award } from "lucide-react";

interface Player {
  name: string;
  score: number;
}

interface FinalResultsProps {
  players: Player[];
  onPlayAgain: () => void;
}

export default function FinalResults({ players, onPlayAgain }: FinalResultsProps) {
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);
  const winner = sortedPlayers[0];

  const getMedalIcon = (position: number) => {
    switch (position) {
      case 0:
        return <Trophy className="w-8 h-8 text-yellow-500" />;
      case 1:
        return <Medal className="w-8 h-8 text-gray-400" />;
      case 2:
        return <Award className="w-8 h-8 text-amber-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-2xl space-y-6">
        <Card className="p-8 bg-gradient-to-br from-primary/10 to-accent/10">
          <div className="text-center space-y-4">
            <Trophy className="w-20 h-20 text-primary mx-auto" />
            <h2 className="text-4xl font-bold">Победитель!</h2>
            <p className="text-3xl font-bold text-primary">{winner.name}</p>
            <p className="text-xl text-muted-foreground">
              {winner.score} {winner.score === 1 ? "очко" : "очков"}
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-2xl font-bold mb-4">Итоговый Счёт</h3>
          <div className="space-y-3">
            {sortedPlayers.map((player, index) => (
              <div
                key={player.name}
                className={`flex items-center justify-between p-4 rounded-lg ${
                  index === 0
                    ? "bg-primary/10 border-2 border-primary"
                    : "bg-secondary/50"
                }`}
                data-testid={`final-player-${index}`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 flex justify-center">
                    {getMedalIcon(index) || (
                      <span className="text-xl font-bold text-muted-foreground">
                        #{index + 1}
                      </span>
                    )}
                  </div>
                  <span className="text-xl font-semibold">{player.name}</span>
                </div>
                <span className="text-2xl font-bold text-primary">
                  {player.score}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Button
          onClick={onPlayAgain}
          size="lg"
          className="w-full h-14 text-lg font-bold"
          data-testid="button-play-again"
        >
          Играть Снова
        </Button>
      </div>
    </div>
  );
}
