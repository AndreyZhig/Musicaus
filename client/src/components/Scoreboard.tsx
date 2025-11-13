import { Card } from "@/components/ui/card";
import { Trophy } from "lucide-react";

interface Player {
  name: string;
  score: number;
  isCurrentTurn?: boolean;
}

interface ScoreboardProps {
  players: Player[];
}

export default function Scoreboard({ players }: ScoreboardProps) {
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-4">
        <Trophy className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-bold">Счёт</h3>
      </div>

      <div className="space-y-2">
        {sortedPlayers.map((player, index) => (
          <div
            key={player.name}
            className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
              player.isCurrentTurn
                ? "bg-primary/10 border-2 border-primary"
                : "bg-secondary/50"
            }`}
            data-testid={`scoreboard-player-${index}`}
          >
            <div className="flex items-center gap-3">
              <span className="text-lg font-bold text-muted-foreground w-6">
                #{index + 1}
              </span>
              <span className="font-semibold">{player.name}</span>
            </div>
            <span className="text-xl font-bold text-primary">
              {player.score}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
