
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

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [query, setQuery] = useState("");

  async function handleSearch(searchQuery: string, pageNumber = 1) {
    try {
      setLoading(true);
      setError(null);
      setSelectedMovie(null);

      const data = await fetchMovies(searchQuery, pageNumber);

      setMovies(data.results);
      setPage(data.page);
      setTotalPages(Math.min(data.total_pages, 500));
      setQuery(searchQuery);
    } catch {
      setError("Не удалось загрузить фильмы. Попробуй ещё раз.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }

  function handlePageChange(newPage: number) {
    if (newPage < 1 || newPage > totalPages || loading) {
      return;
    }

    handleSearch(query, newPage);
  }

  return (
    <div className={styles.app}>
      <h1>React Movies</h1>

      <SearchBar onSubmit={(searchQuery) => handleSearch(searchQuery)} />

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
        <>
          <MovieGrid
            movies={movies}
            onSelect={setSelectedMovie}
          />

          <div className={styles.pagination}>
            <button
              type="button"
              disabled={page === 1}
              onClick={() => handlePageChange(page - 1)}
            >
              Назад
            </button>

            <span>
              Страница {page} из {totalPages}
            </span>

            <button
              type="button"
              disabled={page === totalPages}
              onClick={() => handlePageChange(page + 1)}
            >
              Далее
            </button>
          </div>
        </>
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
