import "./GameCard.css";
import { Check } from "lucide-react";

function GameCard({ game, isSelected, onSelect }) {
  return (
    <div
      className={`game-card ${isSelected ? "selected" : ""}`}
      onClick={onSelect}
    >
      <div className="game-image-wrapper">
        <img
    src={game.image}
    alt={game.title}
    className="game-image"
    style={{
        objectPosition: game.position || "center"
    }}
/>

        <div className="game-overlay">
          <Check className="check-icon" />
        </div>
      </div>

      <div className="game-info">
        <span className="game-team">
          {game.team}
        </span>

        <h3>{game.title}</h3>

        <p>{game.genre}</p>
      </div>
    </div>
  );
}

export default GameCard;