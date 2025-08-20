import { MovieDetail, TMDBResponse } from '@/types/movie';

// 🔑 Directly inject your API key here
const API_KEY = "fe4a973091aa8e16299d12aa95208919";
const BASE_URL = 'https://api.themoviedb.org/3';

// Helper function to make API calls
async function fetchFromTMDB<T>(endpoint: string, params: Record<string, any> = {}): Promise<T> {
  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.set("api_key", API_KEY);

  // add extra params (like page, query, etc.)
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, String(value));
  });

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`TMDB API error: ${response.status}`);
  }

  return response.json();
}

// Get popular movies (for the main listing page)
export async function getPopularMovies(page: number = 1): Promise<TMDBResponse> {
  return fetchFromTMDB<TMDBResponse>(`/movie/popular`, { page });
}

// Search for movies
export async function searchMovies(query: string, page: number = 1): Promise<TMDBResponse> {
  return fetchFromTMDB<TMDBResponse>(`/search/movie`, { query, page });
}

// Get detailed information about a specific movie
export async function getMovieDetails(movieId: number): Promise<MovieDetail> {
  return fetchFromTMDB<MovieDetail>(`/movie/${movieId}`);
}

// Helper function to build image URLs
export function getImageUrl(
  path: string | null,
  size: 'w200' | 'w500' | 'original' = 'w500'
): string {
  if (!path) return '/placeholder-movie.jpg'; // You'll need a placeholder image
  return `https://image.tmdb.org/t/p/${size}${path}`;
}
