export function MovieCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md animate-pulse">
      {/* Poster skeleton */}
      <div className="aspect-[2/3] bg-gray-300 dark:bg-gray-700 rounded-t-lg"></div>
      
      {/* Content skeleton */}
      <div className="p-4 space-y-3">
        {/* Title skeleton */}
        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
        
        {/* Year skeleton */}
        <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-1/4"></div>
        
        {/* Description skeleton */}
        <div className="space-y-2">
          <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded"></div>
          <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-5/6"></div>
        </div>
      </div>
    </div>
  );
}

export function MovieGridSkeleton({ count = 20 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <MovieCardSkeleton key={index} />
      ))}
    </div>
  );
}

export function MovieDetailSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Poster skeleton */}
        <div className="w-full lg:w-1/3">
          <div className="aspect-[2/3] bg-gray-300 dark:bg-gray-700 rounded-lg"></div>
        </div>
        
        {/* Details skeleton */}
        <div className="flex-1 space-y-6">
          {/* Title */}
          <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
          
          {/* Rating and year */}
          <div className="flex gap-4">
            <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-20"></div>
            <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-16"></div>
          </div>
          
          {/* Overview */}
          <div className="space-y-3">
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-4/5"></div>
          </div>
          
          {/* Genres */}
          <div className="flex gap-2">
            <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-16"></div>
            <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-20"></div>
            <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-18"></div>
          </div>
        </div>
      </div>
    </div>
  );
}