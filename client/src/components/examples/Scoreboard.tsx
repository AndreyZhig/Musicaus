import Scoreboard from "../Scoreboard";

export default function ScoreboardExample() {
  const players = [
    { name: "Алексей", score: 12, isCurrentTurn: true },
    { name: "Мария", score: 9 },
    { name: "Дмитрий", score: 7 },
    { name: "Анна", score: 5 },
  ];

  return (
    <div className="p-6 max-w-md mx-auto">
      <Scoreboard players={players} />
    </div>
  );
}
