import { useId } from "react";
import styles from "./SearchBar.module.css";

interface SearchBarProps {
  onSubmit: (query: string) => void;
}

export function SearchBar({ onSubmit }: SearchBarProps) {
  const inputId = useId();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const query = formData.get("query") as string;

    if (!query.trim()) return;

    onSubmit(query);
    form.reset();
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="text"
        name="query"
        id={inputId}
        placeholder="Search movies..."
        autoComplete="off"
      />

      <button className={styles.button} type="submit">
        Search
      </button>
    </form>
  );
}