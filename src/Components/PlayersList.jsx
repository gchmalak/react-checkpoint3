import Player from "./Players"; // ← match the actual filename: Players.jsx
import players from "../players";
// players list component
export default function PlayersList() {
  return (
    <div className="players-page">
      <h1 className="players-title">⚽ FIFA PLAYER CARDS</h1>
      {players.map((player) => (
        <Player key={player.id} {...player} />
      ))}
    </div>
  );
}
