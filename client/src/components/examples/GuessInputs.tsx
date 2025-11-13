import GuessInputs from "../GuessInputs";

export default function GuessInputsExample() {
  return (
    <div className="p-6 max-w-md mx-auto">
      <GuessInputs
        playerName="Алексей"
        onSubmit={(guess) => console.log("Guess submitted:", guess)}
      />
    </div>
  );
}
