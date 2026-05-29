const API_URL = 'https://api.themoviedb.org/3/movie'
const token = import.meta.env.VITE_TMDB_AUTH_TOKEN

export const getMovies = async () => {
  const response = await fetch(`${API_URL}/popular`, {
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch movies: ${response.statusText}`);
  }

  return { movies: await response.json() };
}

export const getMovieById = async (id: string) => {
  const response = await fetch(`${API_URL}/${id}?language=en-US`, {
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch movie: ${response.statusText}`);
  }

  return { video: await response.json() };
}
