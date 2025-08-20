'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, Star } from 'lucide-react';
import { Movie } from '@/types/movie';
import { getImageUrl } from '@/lib/api';
import { useFavorites } from '@/contexts/FavoritesContext';

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
  const isMovieFavorite = isFavorite(movie.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation when clicking heart
    if (isMovieFavorite) {
      removeFromFavorites(movie.id);
    } else {
      addToFavorites(movie);
    }
  };

  return (
    <div className="group relative bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
      <Link href={`/movie/${movie.id}`} className="block">
        <div className="relative aspect-[2/3] overflow-hidden rounded-t-lg">
          <Image
            src={getImageUrl(movie.poster_path)}
            alt={movie.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          
          {/* Rating badge */}
          <div className="absolute top-2 left-2 bg-black/70 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            {movie.vote_average.toFixed(1)}
          </div>
          
          {/* Favorite button */}
          <button
            onClick={handleFavoriteClick}
            className="absolute top-2 right-2 p-2 bg-black/70 rounded-full hover:bg-black/90 transition-colors"
          >
            <Heart 
              className={`w-4 h-4 ${
                isMovieFavorite 
                  ? 'fill-red-500 text-red-500' 
                  : 'text-white hover:text-red-500'
              }`} 
            />
          </button>
        </div>
        
        <div className="p-4">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
            {movie.title}
          </h3>
          
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
            {new Date(movie.release_date).getFullYear()}
          </p>
          
          <p className="text-sm text-gray-700 dark:text-gray-400 line-clamp-3">
            {movie.overview}
          </p>
        </div>
      </Link>
    </div>
  );
}