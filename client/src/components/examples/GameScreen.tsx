import GameScreen from "../GameScreen";

export default function GameScreenExample() {
  const players = [
    { name: "Алексей", score: 0 },
    { name: "Мария", score: 0 },
    { name: "Дмитрий", score: 0 },
  ];

  const songs = [
    {
      id: "1",
      title: "Группа Крови",
      artist: "Кино",
      year: 1988,
      audioUrl: null,
    },
    {
      id: "2",
      title: "Звезда по имени Солнце",
      artist: "Кино",
      year: 1989,
      audioUrl: null,
    },
  ];

  return (
    <GameScreen
      players={players}
      songs={songs}
      onGameEnd={(finalPlayers) => console.log("Game ended:", finalPlayers)}
    />
  );
}
