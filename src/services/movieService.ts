import type { MoviesResponse } from "../types/movie";

const BASE_URL = "https://api.themoviedb.org/3";

const token = import.meta.env.VITE_TMDB_TOKEN;

export async function fetchMovies(
  query: string
): Promise<MoviesResponse> {
  const response = await fetch(
    `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        accept: "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error("Не удалось загрузить фильмы");
  }

  return (await response.json()) as MoviesResponse;
}