import GameScreen from "../GameScreen";

export default function GameScreenExample() {
  const players = [
    { name: "Алексей", score: 0 },
    { name: "Мария", score: 0 },
    { name: "Дмитрий", score: 0 },
  ];

  return (
    <GameScreen
      players={players}
      onGameEnd={(finalPlayers) => console.log("Game ended:", finalPlayers)}
    />
  );
}
