import type { Movie } from "../../types/movie";
import styles from "./MovieCard.module.css";

interface MovieCardProps {
  movie: Movie;
  onSelect: (movie: Movie) => void;
}

export function MovieCard({ movie, onSelect }: MovieCardProps) {
  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  return (
    <li
      className={styles.card}
      onClick={() => onSelect(movie)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(movie);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Подробнее о фильме ${movie.title}`}
    >
      {imageUrl ? (
        <img
          className={styles.image}
          src={imageUrl}
          alt={movie.title}
        />
      ) : (
        <div className={styles.noImage}>Нет постера</div>
      )}

      <h2 className={styles.title}>{movie.title}</h2>

      <p className={styles.rating}>
        Рейтинг: {movie.vote_average.toFixed(1)}
      </p>
    </li>
  );
}