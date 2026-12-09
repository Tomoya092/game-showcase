import "./ProgressBar.css";

function ProgressBar({ current, total }) {

  const percentage = Math.round((current / total) * 100);

  return (
    <section className="progress-section">

      <h2>🎮 Progreso de la Presentación</h2>

      <p className="progress-text">
        <strong>{current}</strong> de <strong>{total}</strong> videojuegos presentados
      </p>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>

      <span className="progress-percent">
        {percentage}%
      </span>

    </section>
  );
}

export default ProgressBar;