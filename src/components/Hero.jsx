import logoSena from './assets/games/logosena.png';
import "./Hero.css";
import LOGOSENA from "../assets/games/logosena.png";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="imgsena">
          <img src={logoSena} alt="Logo SENA" />
        </div>
        <span className="badge">Presentación Oficial</span>
        <h2>Técnico en Programación de Videojuegos</h2>
        <h1>GAME SHOWCASE</h1>
        <p>
          Los aprendices de las fichas PGVJ3 y PGVJ4 presentan
          los proyectos desarrollados durante su proceso de formación.
        </p>

        <div className="event-info">
          <div>📅 31 Julio 2026</div>
          <div>🕢 7:30 PM</div>
          <div>💻 Microsoft Teams</div>
        </div>

        <a href="#games" className="hero-button">
          Conocer los Juegos
        </a>
      </div>
    </section>
  );
}

export default Hero;