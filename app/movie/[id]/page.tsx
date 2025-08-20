'use client';

import { useState, useEffect, useCallback } from 'react';
import { use } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getMovieDetails, getImageUrl } from '@/lib/api';
import { MovieDetail } from '@/types/movie';
import Image from 'next/image';
import { Calendar, Clock, Star, DollarSign } from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default function MovieDetailPage({ params }: PageProps) {
  const { user } = useAuth();
  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const resolvedParams = use(params);

  const loadMovieDetails = useCallback(async () => {
    try {
      setLoading(true);
      const movieId = parseInt(resolvedParams.id, 10);
      
      const movieData = await getMovieDetails(movieId);
      setMovie(movieData);
      setError('');
    } catch (err) {
      setError('Failed to load movie details. Please try again.');
      console.error('Error loading movie details:', err);
    } finally {
      setLoading(false);
    }
  }, [resolvedParams.id]);

  useEffect(() => {
    if (user && resolvedParams.id) {
      loadMovieDetails();
    }
  }, [user, resolvedParams.id, loadMovieDetails]);

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Unknown';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatCurrency = (amount: number) => {
    if (!amount) return 'Unknown';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-lg">Loading movie details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <p className="text-red-500 text-lg mb-4">{error}</p>
          <button 
            onClick={loadMovieDetails}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg">No movie data found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Movie Poster */}
          <div className="lg:col-span-1">
            <div className="relative w-full h-[600px] rounded-lg overflow-hidden shadow-2xl">
              <Image
                src={getImageUrl(movie.poster_path)}
                alt={movie.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Movie Details */}
          <div className="lg:col-span-2">
            <div className="text-white">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{movie.title}</h1>

              {movie.tagline && (
                <p className="text-xl text-blue-300 italic mb-6">
                  &quot;{movie.tagline}&quot;
                </p>
              )}

              {/* Movie Stats */}
              <div className="flex flex-wrap items-center gap-6 mb-8">
                <div className="flex items-center space-x-2">
                  <Star className="w-6 h-6 text-yellow-400 fill-current" />
                  <span className="text-xl font-semibold">
                    {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
                  </span>
                  <span className="text-gray-300">
                    ({movie.vote_count ? movie.vote_count.toLocaleString() : 0} votes)
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <Calendar className="w-6 h-6 text-blue-400" />
                  <span className="text-lg">{formatDate(movie.release_date)}</span>
                </div>

                {movie.runtime && (
                  <div className="flex items-center space-x-2">
                    <Clock className="w-6 h-6 text-green-400" />
                    <span className="text-lg">{movie.runtime} min</span>
                  </div>
                )}
              </div>

              {/* Overview */}
              <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">Overview</h2>
                <p className="text-lg leading-relaxed text-gray-200">
                  {movie.overview || 'No overview available.'}
                </p>
              </div>

              {/* Genres */}
              <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">Genres</h2>
                <div className="flex flex-wrap gap-3">
                  {movie.genres && movie.genres.length > 0 ? (
                    movie.genres.map((genre) => (
                      <span
                        key={genre.id}
                        className="px-4 py-2 bg-blue-600 bg-opacity-80 rounded-full text-sm font-medium"
                      >
                        {genre.name}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-400">No genres available</span>
                  )}
                </div>
              </div>

              {/* Additional Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {movie.budget && movie.budget > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-2 flex items-center">
                      <DollarSign className="w-5 h-5 mr-2 text-green-400" />
                      Budget
                    </h3>
                    <p className="text-gray-300">{formatCurrency(movie.budget)}</p>
                  </div>
                )}

                {movie.revenue && movie.revenue > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-2 flex items-center">
                      <DollarSign className="w-5 h-5 mr-2 text-yellow-400" />
                      Revenue
                    </h3>
                    <p className="text-gray-300">{formatCurrency(movie.revenue)}</p>
                  </div>
                )}

                {movie.status && (
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Status</h3>
                    <p className="text-gray-300">{movie.status}</p>
                  </div>
                )}

                {movie.original_language && (
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Original Language</h3>
                    <p className="text-gray-300">{movie.original_language.toUpperCase()}</p>
                  </div>
                )}
              </div>

              {/* Production Companies */}
              {movie.production_companies && movie.production_companies.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-lg font-semibold mb-4">Production Companies</h3>
                  <div className="flex flex-wrap gap-4">
                    {movie.production_companies.map((company) => (
                      <div key={company.id} className="text-gray-300">
                        {company.name}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}