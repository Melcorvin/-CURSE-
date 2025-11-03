import React from 'react';
import MovieCard from './MovieCard';

const MovieList = ({ movies, loading, error }) => {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="loading-spinner mb-4"></div>
        <p className="text-inferno-orange font-metal text-xl">Loading movies...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500 font-metal text-2xl mb-4">⚠️ {error}</p>
      </div>
    );
  }

  if (!movies || movies.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 font-metal text-2xl mb-4">🔍 No movies found</p>
        <p className="text-gray-500 font-rajdhani">Try searching for something else</p>
      </div>
    );
  }

  return (
    <div className="px-4 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default MovieList;
