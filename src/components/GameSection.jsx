import "./GameSection.css";
import { useState } from "react";

import games from "../data/games";
import GameCard from "./GameCard";

import ProgressBar from "./ProgressBar";

function GameSection({
  selectedGames,
  setSelectedGames,
}) {


  const handleSelect = (id) => {

    setSelectedGames((prev) => {

      if (prev.includes(id)) {
        return prev.filter((gameId) => gameId !== id);
      }

      return [...prev, id];

    });

  };

  return (

    <section
      id="games"
      className="games-section"
    >

      <h2>Videojuegos Participantes</h2>

      <ProgressBar
    current={selectedGames.length}
    total={games.length}
/>

      <div className="games-grid">

        {games.map((game) => (

          <GameCard
            key={game.id}
            game={game}
            isSelected={selectedGames.includes(game.id)}
            onSelect={() => handleSelect(game.id)}
          />

        ))}

      </div>

    </section>

  );

}

export default GameSection;