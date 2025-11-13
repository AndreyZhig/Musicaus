import SongCard from "../SongCard";

export default function SongCardExample() {
  return (
    <div className="p-6 max-w-md mx-auto space-y-6">
      <div>
        <p className="text-sm text-muted-foreground mb-2">Hidden state:</p>
        <SongCard />
      </div>
      <div>
        <p className="text-sm text-muted-foreground mb-2">Revealed state:</p>
        <SongCard
          revealed
          song={{
            title: "Группа Крови",
            artist: "Кино",
            year: 1988,
          }}
        />
      </div>
    </div>
  );
}
