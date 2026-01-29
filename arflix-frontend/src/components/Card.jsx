import { useNavigate } from "react-router-dom";
import "../styles/card.css";

export default function Card({ movie }) {
  const navigate = useNavigate();

  return (
    <div
      className="carousel-card"
      onClick={() => navigate(`/movie/${movie.id}`)}
      style={{ backgroundImage: `url(${movie.backdrop})` }}
    >
      <div className="carousel-card-overlay" />

      <div className="carousel-card-info">
        <h3>{movie.title}</h3>

        <div className="carousel-card-actions">
          <button>▶ Ver</button>
          <button>＋ Guardar</button>
          <button>↗ Compartir</button>
        </div>
      </div>
    </div>
  );
}
