import FinalResults from "../FinalResults";

export default function FinalResultsExample() {
  const players = [
    { name: "Алексей", score: 15 },
    { name: "Мария", score: 12 },
    { name: "Дмитрий", score: 9 },
    { name: "Анна", score: 6 },
  ];

  return (
    <FinalResults
      players={players}
      onPlayAgain={() => console.log("Play again")}
    />
  );
}
