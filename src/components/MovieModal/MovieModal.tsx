import { useEffect } from "react";
import type { Movie } from "../../types/movie";
import styles from "./MovieModal.module.css";

interface MovieModalProps {
  movie: Movie;
  onClose: () => void;
}

export function MovieModal({ movie, onClose }: MovieModalProps) {
  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className={styles.closeButton}
          type="button"
          onClick={onClose}
          aria-label="Close modal"
        >
          ×
        </button>

        {imageUrl && (
          <img
            className={styles.image}
            src={imageUrl}
            alt={movie.title}
          />
        )}

        <div className={styles.content}>
          <h2>{movie.title}</h2>

          <p>
            <strong>Дата выхода:</strong>{" "}
            {movie.release_date || "Не указана"}
          </p>

          <p>
            <strong>Рейтинг:</strong>{" "}
            {movie.vote_average.toFixed(1)}
          </p>

          <p>{movie.overview || "Описание отсутствует."}</p>
        </div>
      </div>
    </div>
  );
}