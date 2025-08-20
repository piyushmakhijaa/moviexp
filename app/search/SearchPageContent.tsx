'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, Loader2 } from 'lucide-react';
import { Movie } from '@/types/movie';
import { searchMovies } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import MovieCard from '@/components/MovieCard';
import { MovieGridSkeleton } from '@/components/LoadingSkeleton';

export default function SearchPageContent() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentQuery, setCurrentQuery] = useState('');
  
  const { user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  // Get search query from URL params
  useEffect(() => {
    const query = searchParams.get('q') || '';
    setSearchQuery(query);
    setCurrentQuery(query);
    if (query && user) {
      performSearch(query, 1);
    }
  }, [searchParams, user]);

  const performSearch = async (query: string, pageNumber: number, append = false) => {
    if (!query.trim()) return;

    try {
      if (pageNumber === 1) {
        setLoading(true);
        setMovies([]);
      } else {
        setLoadingMore(true);
      }

      const response = await searchMovies(query.trim(), pageNumber);
      
      if (append) {
        setMovies(prev => [...prev, ...response.results]);
      } else {
        setMovies(response.results);
      }

      setHasMore(pageNumber < response.total_pages);
      setError('');
    } catch (err) {
      setError('Failed to search movies. Please try again.');
      console.error('Error searching movies:', err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setCurrentQuery(searchQuery.trim());
      setPage(1);
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const loadMore = () => {
    if (!loadingMore && hasMore && currentQuery) {
      const nextPage = page + 1;
      setPage(nextPage);
      performSearch(currentQuery, nextPage, true);
    }
  };

  // Infinite scroll handler
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop >=
        document.documentElement.offsetHeight - 1000 // Load when 1000px from bottom
      ) {
        loadMore();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadingMore, hasMore, page, currentQuery]);

  if (!user) {
    return null; // Don&apos;t render anything while redirecting
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Search Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          Search Movies
        </h1>
        
        {/* Search Form */}
        <form onSubmit={handleSearch} className="max-w-2xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for movies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg 
                       bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-lg
                       focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 px-4 py-2 
                       bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Search
            </button>
          </div>
        </form>

        {/* Search Results Info */}
        {currentQuery && !loading && (
          <div className="mt-4 text-gray-600 dark:text-gray-400">
            {movies.length > 0 ? (
              <p>
                Found {movies.length} result{movies.length !== 1 ? 's' : ''} for &quot;{currentQuery}&quot;
              </p>
            ) : (
              <p>No results found for &quot;{currentQuery}&quot;</p>
            )}
          </div>
        )}
      </div>

      {/* Loading State */}
      {loading && (
        <MovieGridSkeleton />
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="text-center">
          <div className="bg-red-50 dark:bg-red-900/50 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 px-4 py-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-2">Search Error</h2>
            <p className="mb-4">{error}</p>
            <button
              onClick={() => currentQuery && performSearch(currentQuery, 1)}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      )}

      {/* Results */}
      {!loading && movies.length > 0 && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>

          {/* Loading More */}
          {loadingMore && (
            <div className="flex justify-center items-center mt-8">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
              <span className="ml-2 text-gray-600 dark:text-gray-400">Loading more results...</span>
            </div>
          )}

          {/* End Message */}
          {!hasMore && (
            <div className="text-center mt-8 text-gray-600 dark:text-gray-400">
              You&apos;ve reached the end of the search results!
            </div>
          )}
        </>
      )}

      {/* No Results */}
      {!loading && currentQuery && movies.length === 0 && !error && (
        <div className="text-center py-12">
          <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No movies found
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Try adjusting your search terms or check the spelling.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setCurrentQuery('');
              setMovies([]);
              router.push('/search');
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Clear Search
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !currentQuery && (
        <div className="text-center py-12">
          <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Search for Movies
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Enter a movie title in the search box above to get started.
          </p>
        </div>
      )}
    </div>
  );
}