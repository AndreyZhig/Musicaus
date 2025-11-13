import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { X, UserPlus, Shuffle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface PlayerSetupProps {
  onStartGame: (players: string[]) => void;
}

export default function PlayerSetup({ onStartGame }: PlayerSetupProps) {
  const [players, setPlayers] = useState<string[]>([]);
  const [newPlayerName, setNewPlayerName] = useState("");

  const addPlayer = () => {
    if (newPlayerName.trim() && players.length < 8) {
      setPlayers([...players, newPlayerName.trim()]);
      setNewPlayerName("");
    }
  };

  const removePlayer = (index: number) => {
    setPlayers(players.filter((_, i) => i !== index));
  };

  const shuffleAndStart = () => {
    const shuffled = [...players].sort(() => Math.random() - 0.5);
    onStartGame(shuffled);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className="w-full max-w-2xl p-8 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold">Добавьте Игроков</h2>
          <p className="text-muted-foreground text-lg">
            Минимум 2 игрока, максимум 8
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex gap-3">
            <Input
              placeholder="Имя игрока"
              value={newPlayerName}
              onChange={(e) => setNewPlayerName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addPlayer()}
              className="h-12 text-base"
              data-testid="input-player-name"
              maxLength={20}
            />
            <Button
              onClick={addPlayer}
              disabled={!newPlayerName.trim() || players.length >= 8}
              size="lg"
              className="h-12"
              data-testid="button-add-player"
            >
              <UserPlus className="w-5 h-5" />
            </Button>
          </div>

          <div className="flex flex-wrap gap-2 min-h-12">
            {players.map((player, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="px-4 py-2 text-base gap-2"
                data-testid={`badge-player-${index}`}
              >
                {player}
                <button
                  onClick={() => removePlayer(index)}
                  className="hover:text-destructive transition-colors"
                  data-testid={`button-remove-player-${index}`}
                >
                  <X className="w-4 h-4" />
                </button>
              </Badge>
            ))}
          </div>
        </div>

        <Button
          onClick={shuffleAndStart}
          disabled={players.length < 2}
          size="lg"
          className="w-full h-14 text-lg font-bold gap-2"
          data-testid="button-start-with-players"
        >
          <Shuffle className="w-5 h-5" />
          Перемешать и Начать
        </Button>

        {players.length < 2 && (
          <p className="text-sm text-muted-foreground text-center">
            Добавьте минимум 2 игроков для начала игры
          </p>
        )}
      </Card>
    </div>
  );
}
