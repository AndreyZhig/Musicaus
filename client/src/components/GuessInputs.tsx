import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface GuessInputsProps {
  playerName: string;
  onSubmit: (guess: { year: number; title?: string; artist?: string }) => void;
  disabled?: boolean;
}

export default function GuessInputs({ playerName, onSubmit, disabled = false }: GuessInputsProps) {
  const [year, setYear] = useState("");
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");

  const handleSubmit = () => {
    if (!year || isNaN(Number(year))) return;

    onSubmit({
      year: Number(year),
      title: title.trim() || undefined,
      artist: artist.trim() || undefined,
    });

    setYear("");
    setTitle("");
    setArtist("");
  };

  const canSubmit = year && !isNaN(Number(year)) && Number(year) >= 1900 && Number(year) <= 2025;

  return (
    <Card className="p-6 space-y-4">
      <div className="text-center">
        <h3 className="text-xl font-bold">{playerName}</h3>
        <p className="text-sm text-muted-foreground">Ваш ход</p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="year" className="text-base font-medium">
            Год выпуска *
          </Label>
          <Input
            id="year"
            type="number"
            placeholder="1990"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="h-14 text-base"
            min="1900"
            max="2025"
            disabled={disabled}
            data-testid="input-year"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="title" className="text-base font-medium">
            Название песни (опционально)
          </Label>
          <Input
            id="title"
            type="text"
            placeholder="Группа Крови"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="h-14 text-base"
            disabled={disabled}
            data-testid="input-title"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="artist" className="text-base font-medium">
            Исполнитель (опционально)
          </Label>
          <Input
            id="artist"
            type="text"
            placeholder="Кино"
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
            className="h-14 text-base"
            disabled={disabled}
            data-testid="input-artist"
          />
        </div>
      </div>

      <Button
        onClick={handleSubmit}
        disabled={!canSubmit || disabled}
        size="lg"
        className="w-full h-14 text-lg font-bold"
        data-testid="button-submit-guess"
      >
        Отправить
      </Button>

      {title && artist && (
        <p className="text-sm text-center text-muted-foreground">
          +3 очка за правильный ответ!
        </p>
      )}
    </Card>
  );
}
