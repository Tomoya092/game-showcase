import { useState } from "react";

import "./App.css";

import Header from "./components/Header";
import Hero from "./components/Hero";
import GameSection from "./components/GameSection";
import ProgressBar from "./components/ProgressBar";
import EndScreen from "./components/EndScreen";

import games from "./data/games";

function App() {

  // Juegos seleccionados
  const [selectedGames, setSelectedGames] = useState([]);

  // Evento finalizado
  const [eventFinished, setEventFinished] = useState(false);

  // Si el evento terminó solo mostramos el EndScreen
  if (eventFinished) {
    return <EndScreen />;
  }

  return (
    <>
      <Header />

      <Hero />

      <GameSection
        selectedGames={selectedGames}
        setSelectedGames={setSelectedGames}
      />

      <ProgressBar
        current={selectedGames.length}
        total={games.length}
      />

      <div
        style={{
          textAlign: "center",
          padding: "60px",
        }}
      >
        <button
          className="finish-button"
          onClick={() => setEventFinished(true)}
        >
          Finalizar Evento
        </button>
      </div>

    </>
  );
}

export default App;