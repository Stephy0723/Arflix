import { useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Row from "../components/Row";
import SearchBar from "../components/SearchBar";
import Tags from "../components/Tags";
import { useMovies } from "../hooks/useMovies";

export default function Home() {
  const { trending } = useMovies();

  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState("All");

  // 👇 SOLO TAGS QUE EXISTEN EN LOS DATOS
  const tags = ["All", "Action", "Drama", "Sci-Fi"];

  const filteredMovies = trending.filter(movie => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesTag =
      activeTag === "All" ||
      movie.genres.includes(activeTag);

    return matchesSearch && matchesTag;
  });

  return (
    <>
      <Navbar />
      <Hero movies={trending} />

      <SearchBar value={search} onChange={setSearch} />
      <Tags
        tags={tags}
        activeTag={activeTag}
        onSelect={setActiveTag}
      />

      <Row title="Resultados" movies={filteredMovies} />
    </>
  );
}
