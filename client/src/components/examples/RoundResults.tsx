import RoundResults from "../RoundResults";

export default function RoundResultsExample() {
  const correctAnswer = {
    year: 1988,
    title: "Группа Крови",
    artist: "Кино",
  };

  const guesses = [
    {
      playerName: "Алексей",
      year: 1988,
      title: "Группа Крови",
      artist: "Кино",
      pointsEarned: 3,
      yearDifference: 0,
    },
    {
      playerName: "Мария",
      year: 1990,
      title: "Группа Крови",
      artist: "ДДТ",
      pointsEarned: 0,
      yearDifference: 2,
    },
    {
      playerName: "Дмитрий",
      year: 1985,
      pointsEarned: 0,
      yearDifference: 3,
    },
  ];

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <RoundResults
        correctAnswer={correctAnswer}
        guesses={guesses}
        onNextRound={() => console.log("Next round")}
      />
    </div>
  );
}
