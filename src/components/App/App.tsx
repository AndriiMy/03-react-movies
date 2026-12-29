import { useState } from "react";
import { Toaster, toast } from "sonner";
import { ErrorMessage } from "@/components/ErrorMessage/ErrorMessage";
import { Loader } from "@/components/Loader/Loader";
import { MovieGrid } from "@/components/MovieGrid/MovieGrid";
import { MovieModal } from "@/components/MovieModal/MovieModal";
import { SearchBar } from "@/components/SearchBar/SearchBar";
import { fetchMovies } from "@/services/movieService";
import type { Movie } from "@/types/movie";
import styles from "./App.module.css";

export function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  async function searchMovies(query: string) {
    setIsLoading(true);
    setIsError(false);
    setMovies([]);
    setSelectedMovie(null);

    try {
      const results = await fetchMovies(query);
      setMovies(results);

      if (results.length === 0) {
        toast.error("No movies found for your request.");
      }
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className={styles.app}>
      <SearchBar onSubmit={searchMovies} />

      <main className={styles.container}>
        {isLoading && <Loader />}
        {isError && <ErrorMessage />}
        {!isLoading && !isError && (
          <MovieGrid movies={movies} onSelect={setSelectedMovie} />
        )}
      </main>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}

      <Toaster />
    </div>
  );
}