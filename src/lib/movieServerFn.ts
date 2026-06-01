const API_URL = 'https://api.themoviedb.org/3/movie'
const token = import.meta.env.VITE_TMDB_AUTH_TOKEN

export async function getMovies() {
  const response = await fetch(`${API_URL}/popular`, {
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${token}`,
    },
  })

  if (!response.ok) {
    throw new Error(`Movies fetch failed: ${response.statusText}`)
  }

  const movies = await response.json()
  return { movies }
}

export async function getMovieById(id: string) {
  const response = await fetch(`${API_URL}/${id}?language=en-US`, {
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${token}`,
    },
  })

  if (!response.ok) {
    throw new Error(`Movie fetch failed: ${response.statusText}`)
  }

  const video = await response.json()
  return { video }
}
