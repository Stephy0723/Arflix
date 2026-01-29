import { useParams } from "react-router-dom";
import { useMovies } from "../hooks/useMovies";
import Navbar from "../components/Navbar";
import "../styles/movie-detail.css";

export default function MovieDetail() {
  const { id } = useParams();
  const { allMovies } = useMovies();

  const movie = allMovies.find(m => m.id === Number(id));

  if (!movie) {
    return (
      <>
        <Navbar />
        <div className="movie-not-found">Película no encontrada</div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section
        className="movie-hero"
        style={{ backgroundImage: `url(${movie.backdrop})` }}
      >
        <div className="movie-overlay" />

        <div className="movie-content">
          <h1>{movie.title}</h1>

          <p className="movie-description">
            {movie.description}
          </p>

          <div className="movie-actions">
            <button className="play">▶ Ver</button>
            <button>＋ Guardar</button>
            <button>↗ Compartir</button>
          </div>
        </div>
      </section>
    </>
  );
}
