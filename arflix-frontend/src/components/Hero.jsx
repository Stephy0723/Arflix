import { useState } from "react";
import "../styles/hero.css";

export default function Hero({ movies }) {
  const [index, setIndex] = useState(0);

  if (!movies || movies.length === 0) return null;

  const movie = movies[index];

  const next = () => {
    setIndex((prev) => (prev + 1) % movies.length);
  };

  const prev = () => {
    setIndex((prev) =>
      prev === 0 ? movies.length - 1 : prev - 1
    );
  };

  return (
    <header
      className="hero"
      style={{
        backgroundImage: `url(${movie.backdrop})`,
      }}
    >
      {/* degradado */}
      <div className="hero-overlay" />

      {/* navegación */}
      <button className="hero-nav left" onClick={prev}>
        ❮
      </button>

      <button className="hero-nav right" onClick={next}>
        ❯
      </button>

      {/* contenido */}
      <div className="hero-content">
        <h1>{movie.title}</h1>
        <p>{movie.description}</p>

        <div className="hero-actions">
          <button className="btn play">▶ Ver</button>
          <button className="btn secondary">＋ Guardar</button>
          <button className="btn secondary">↗ Compartir</button>
        </div>
      </div>
    </header>
  );
}
