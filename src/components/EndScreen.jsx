import "./EndScreen.css";

function EndScreen() {
  return (
    <section className="end-screen">

      <div className="glow"></div>

      <div className="end-card">

        <div className="trophy">
          🏆
        </div>

        <span className="edition">
          GAME SHOWCASE 2026
        </span>

        <h1>
          ¡Gracias por acompañarnos!
        </h1>

        <div className="divider"></div>

        <p className="description">
          Presentación de proyectos del
          <strong> Técnico en Programación de Videojuegos Virtual</strong>
        </p>

        <p className="center">
          Centro de Electricidad y Automatización Industrial

          <br />
          <strong>SENA Regional Valle - Salomia</strong>
        </p>

        <div className="chips">

          <span>PGVJ3</span>

          <span>PGVJ4</span>

        </div>

        <blockquote>

          "Cada gran videojuego comienza con una idea.

          Hoy ustedes demostraron que esas ideas pueden convertirse en realidad."

        </blockquote>

        <div className="divider"></div>

        <h3>

          Nos vemos en una próxima edición.

        </h3>

        <p className="footer">

          Gracias a todos los aprendices,

          instructores e invitados por hacer parte

          de esta experiencia.

        </p>

      </div>

    </section>
  );
}

export default EndScreen;