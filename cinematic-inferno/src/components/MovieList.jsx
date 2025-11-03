import MovieCard from './MovieCard';

const MovieList = ({ movies, loading }) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-ember-pulse inline-block">
            <div className="w-16 h-16 border-4 border-inferno-ember border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-inferno-orange text-xl font-bold mt-4 tracking-wider">
            LOADING MOVIES...
          </p>
        </div>
      </div>
    );
  }

  if (!movies || movies.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-center glass-card p-12 rounded-lg max-w-md mx-4">
          <div className="text-6xl mb-4">🔥</div>
          <h2 className="text-2xl sm:text-3xl text-metal text-inferno-flame mb-4">
            NO MOVIES FOUND
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            The search didn't ignite any results. Try another movie title!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Now Showing banner */}
      <div className="mb-8 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl text-metal molten-text inline-block">
          🔥 NOW SHOWING 🔥
        </h2>
      </div>

      {/* Movie grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6 lg:gap-8">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default MovieList;
