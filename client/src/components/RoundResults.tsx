import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, Medal } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface PlayerGuess {
  playerName: string;
  year: number;
  title?: string;
  artist?: string;
  pointsEarned: number;
  yearDifference: number;
}

interface RoundResultsProps {
  correctAnswer: {
    year: number;
    title: string;
    artist: string;
  };
  guesses: PlayerGuess[];
  onNextRound: () => void;
}

export default function RoundResults({ correctAnswer, guesses, onNextRound }: RoundResultsProps) {
  const closestGuess = [...guesses].sort((a, b) => a.yearDifference - b.yearDifference)[0];

  return (
    <div className="space-y-6">
      <Card className="p-6 space-y-4 bg-primary/5">
        <h3 className="text-2xl font-bold text-center">Правильный Ответ</h3>
        <div className="text-center space-y-2">
          <p className="text-3xl font-bold text-primary">{correctAnswer.year}</p>
          <p className="text-xl font-semibold">{correctAnswer.title}</p>
          <p className="text-lg text-muted-foreground">{correctAnswer.artist}</p>
        </div>
      </Card>

      <div className="space-y-3">
        <h4 className="text-lg font-bold">Ответы Игроков</h4>
        {guesses.map((guess, index) => (
          <Card
            key={index}
            className={`p-4 ${
              guess.pointsEarned > 0 ? "bg-primary/5 border-primary" : ""
            }`}
            data-testid={`result-player-${index}`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-bold">{guess.playerName}</span>
                  {guess === closestGuess && (
                    <Medal className="w-4 h-4 text-primary" />
                  )}
                </div>

                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">Год:</span>
                    <span className="font-semibold">{guess.year}</span>
                    <span className="text-xs text-muted-foreground">
                      (разница: {guess.yearDifference})
                    </span>
                  </div>

                  {guess.title && (
                    <div className="flex items-center gap-2">
                      {guess.title === correctAnswer.title ? (
                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                      ) : (
                        <XCircle className="w-4 h-4 text-destructive" />
                      )}
                      <span className="text-muted-foreground">Название:</span>
                      <span>{guess.title}</span>
                    </div>
                  )}

                  {guess.artist && (
                    <div className="flex items-center gap-2">
                      {guess.artist === correctAnswer.artist ? (
                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                      ) : (
                        <XCircle className="w-4 h-4 text-destructive" />
                      )}
                      <span className="text-muted-foreground">Исполнитель:</span>
                      <span>{guess.artist}</span>
                    </div>
                  )}
                </div>
              </div>

              <Badge
                variant={guess.pointsEarned > 0 ? "default" : "secondary"}
                className="text-lg font-bold px-3 py-1"
              >
                +{guess.pointsEarned}
              </Badge>
            </div>
          </Card>
        ))}
      </div>

      <Button
        onClick={onNextRound}
        size="lg"
        className="w-full h-14 text-lg font-bold"
        data-testid="button-next-round"
      >
        Следующий Раунд
      </Button>
    </div>
  );
}
