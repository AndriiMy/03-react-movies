import { useState } from "react";
import styles from "./App.module.css";

import { SearchBar } from "../SearchBar/SearchBar";
import { MovieGrid } from "../MovieGrid/MovieGrid";
import { MovieModal } from "../MovieModal/MovieModal";

import { fetchMovies } from "../../services/movieService";
import type { Movie } from "../../types/movie";

export function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSearch(query: string) {
    try {
      setLoading(true);
      setError(null);
      setSelectedMovie(null);

      const data = await fetchMovies(query);
      setMovies(data.results);
    } catch {
      setError("Не удалось загрузить фильмы. Попробуй ещё раз.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.app}>
      <h1>React Movies</h1>

      <SearchBar onSubmit={handleSearch} />

      {loading && (
  <div
    className={styles.loader}
    role="status"
    aria-label="Загрузка фильмов"
  />
)}

      {error && <p>{error}</p>}

      {!loading && !error && movies.length === 0 && (
  <p>Фильмы не найдены. Попробуй другой запрос.</p>
)}

      {!loading && movies.length > 0 && (
        <MovieGrid
          movies={movies}
          onSelect={setSelectedMovie}
        />
      )}

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}