import movies from "../data/movies";

export function useMovies() {
  return {
    trending: movies,   // 🔥 NO filtres todavía
    topRated: movies,
    allMovies: movies
  };
}
