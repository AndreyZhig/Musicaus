import PlayerSetup from "../PlayerSetup";

export default function PlayerSetupExample() {
  return (
    <PlayerSetup
      onStartGame={(players) => console.log("Starting game with players:", players)}
    />
  );
}
