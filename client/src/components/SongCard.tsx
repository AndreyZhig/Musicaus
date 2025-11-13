import { Card } from "@/components/ui/card";
import { Music } from "lucide-react";

interface SongCardProps {
  revealed?: boolean;
  song?: {
    title: string;
    artist: string;
    year: number;
    artworkUrl?: string;
  };
}

export default function SongCard({ revealed = false, song }: SongCardProps) {
  return (
    <Card className="p-6 space-y-4">
      <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent/30 flex items-center justify-center overflow-hidden">
        {song?.artworkUrl ? (
          <img 
            src={song.artworkUrl} 
            alt="Album artwork" 
            className="w-full h-full object-cover"
          />
        ) : (
          <Music className="w-24 h-24 text-muted-foreground" />
        )}
      </div>

      {revealed && song && (
        <div className="space-y-2 text-center">
          <h3 className="text-2xl font-bold" data-testid="text-song-title">
            {song.title}
          </h3>
          <p className="text-lg text-muted-foreground" data-testid="text-song-artist">
            {song.artist}
          </p>
          <p className="text-3xl font-bold text-primary" data-testid="text-song-year">
            {song.year}
          </p>
        </div>
      )}

      {!revealed && (
        <div className="space-y-2 text-center">
          <p className="text-lg text-muted-foreground">
            Слушайте и угадывайте!
          </p>
        </div>
      )}
    </Card>
  );
}
