import Card from "./Card";
import "../styles/row.css";

export default function Row({ title, movies }) {
  return (
    <section className="row">
      <h3>{title}</h3>
      <div className="row-cards">
        {movies.map(movie => (
          <Card key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
