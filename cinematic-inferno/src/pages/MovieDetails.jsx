import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieDetails } from '../services/api';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      setLoading(true);
      const data = await getMovieDetails(id);
      setMovie(data);
      setLoading(false);
    };

    fetchMovieDetails();
  }, [id]);

  const getRatingLevel = (rating) => {
    const numRating = parseFloat(rating);
    if (numRating >= 7) return 'high';
    if (numRating >= 5) return 'medium';
    return 'low';
  };

  const getRatingColor = (level) => {
    if (level === 'high') return 'text-inferno-gold';
    if (level === 'medium') return 'text-inferno-orange';
    return 'text-inferno-red';
  };

  if (loading) {
    return (
      <div className="min-h-screen smoke-bg flex justify-center items-center">
        <div className="text-center">
          <div className="animate-ember-pulse inline-block">
            <div className="w-20 h-20 border-4 border-inferno-ember border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-inferno-orange text-2xl font-bold mt-6 tracking-wider">
            LOADING DETAILS...
          </p>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen smoke-bg flex justify-center items-center">
        <div className="text-center glass-card p-12 rounded-lg max-w-md mx-4">
          <div className="text-6xl mb-4">🔥</div>
          <h2 className="text-3xl text-metal text-inferno-flame mb-4">
            MOVIE NOT FOUND
          </h2>
          <button
            onClick={() => navigate('/')}
            className="bg-gradient-to-r from-inferno-ember to-inferno-flame text-white px-8 py-3 rounded-lg font-bold tracking-wider hover:shadow-flame transition-all duration-300"
          >
            BACK TO HOME
          </button>
        </div>
      </div>
    );
  }

  const posterUrl = movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/400x600/1a1a1a/ff4400?text=No+Poster';
  const ratingLevel = getRatingLevel(movie.imdbRating);

  return (
    <div className="min-h-screen smoke-bg">
      <div className="container mx-auto px-4 py-8">
        {/* Back button */}
        <button
          onClick={() => navigate('/')}
          className="mb-6 flex items-center gap-2 text-inferno-orange hover:text-inferno-flame transition-colors duration-300 font-bold tracking-wide"
        >
          <span className="text-2xl">←</span>
          <span>BACK TO MOVIES</span>
        </button>

        {/* Movie details container */}
        <div className="glass-card rounded-lg overflow-hidden shadow-ember-lg ember-border">
          {/* Mobile layout */}
          <div className="md:hidden">
            {/* Poster */}
            <div className="relative">
              <img
                src={posterUrl}
                alt={movie.Title}
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
            </div>

            {/* Info */}
            <div className="p-6">
              <h1 className="text-3xl text-metal molten-text mb-2">
                {movie.Title}
              </h1>

              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-inferno-orange font-bold">{movie.Year}</span>
                <span className="text-gray-500">•</span>
                <span className="text-inferno-flame">{movie.Rated}</span>
                <span className="text-gray-500">•</span>
                <span className="text-gray-300">{movie.Runtime}</span>
              </div>

              {/* Rating */}
              {movie.imdbRating !== 'N/A' && (
                <div className={`inline-block rating-glow px-6 py-3 rounded-lg mb-6 ${getRatingColor(ratingLevel)}`} data-rating={ratingLevel}>
                  <div className="flex items-center gap-2">
                    <span className="text-3xl font-bold">{movie.imdbRating}</span>
                    <div className="text-xs">
                      <div className="font-bold">IMDb RATING</div>
                      <div className="text-gray-400">{movie.imdbVotes} votes</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Genre */}
              <div className="mb-6">
                <h3 className="text-inferno-orange font-bold mb-2 tracking-wider">GENRE</h3>
                <div className="flex flex-wrap gap-2">
                  {movie.Genre.split(', ').map((genre, index) => (
                    <span
                      key={index}
                      className="bg-inferno-darkGray border border-inferno-ember/40 px-4 py-2 rounded-lg text-sm"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>

              {/* Plot */}
              <div className="mb-6">
                <h3 className="text-inferno-orange font-bold mb-2 tracking-wider">PLOT</h3>
                <p className="text-gray-300 leading-relaxed">{movie.Plot}</p>
              </div>

              {/* Director */}
              {movie.Director !== 'N/A' && (
                <div className="mb-4">
                  <h3 className="text-inferno-orange font-bold mb-2 tracking-wider">DIRECTOR</h3>
                  <p className="text-white">{movie.Director}</p>
                </div>
              )}

              {/* Cast */}
              {movie.Actors !== 'N/A' && (
                <div className="mb-4">
                  <h3 className="text-inferno-orange font-bold mb-2 tracking-wider">CAST</h3>
                  <p className="text-white">{movie.Actors}</p>
                </div>
              )}

              {/* Writers */}
              {movie.Writer !== 'N/A' && (
                <div className="mb-4">
                  <h3 className="text-inferno-orange font-bold mb-2 tracking-wider">WRITERS</h3>
                  <p className="text-gray-300">{movie.Writer}</p>
                </div>
              )}

              {/* Release Date */}
              {movie.Released !== 'N/A' && (
                <div className="mb-4">
                  <h3 className="text-inferno-orange font-bold mb-2 tracking-wider">RELEASE DATE</h3>
                  <p className="text-white">{movie.Released}</p>
                </div>
              )}

              {/* Language */}
              {movie.Language !== 'N/A' && (
                <div className="mb-4">
                  <h3 className="text-inferno-orange font-bold mb-2 tracking-wider">LANGUAGE</h3>
                  <p className="text-white">{movie.Language}</p>
                </div>
              )}

              {/* Country */}
              {movie.Country !== 'N/A' && (
                <div className="mb-4">
                  <h3 className="text-inferno-orange font-bold mb-2 tracking-wider">COUNTRY</h3>
                  <p className="text-white">{movie.Country}</p>
                </div>
              )}

              {/* Awards */}
              {movie.Awards !== 'N/A' && movie.Awards !== 'N/A' && (
                <div className="mb-4">
                  <h3 className="text-inferno-orange font-bold mb-2 tracking-wider">AWARDS</h3>
                  <p className="text-inferno-gold">{movie.Awards}</p>
                </div>
              )}

              {/* Box Office */}
              {movie.BoxOffice && movie.BoxOffice !== 'N/A' && (
                <div className="mb-4">
                  <h3 className="text-inferno-orange font-bold mb-2 tracking-wider">BOX OFFICE</h3>
                  <p className="text-inferno-gold text-xl font-bold">{movie.BoxOffice}</p>
                </div>
              )}
            </div>
          </div>

          {/* Desktop layout */}
          <div className="hidden md:flex">
            {/* Poster section */}
            <div className="w-1/3 relative">
              <img
                src={posterUrl}
                alt={movie.Title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Details section */}
            <div className="w-2/3 p-8 lg:p-12">
              <h1 className="text-4xl lg:text-5xl text-metal molten-text mb-4">
                {movie.Title}
              </h1>

              <div className="flex flex-wrap gap-3 mb-6 text-lg">
                <span className="text-inferno-orange font-bold">{movie.Year}</span>
                <span className="text-gray-500">•</span>
                <span className="text-inferno-flame">{movie.Rated}</span>
                <span className="text-gray-500">•</span>
                <span className="text-gray-300">{movie.Runtime}</span>
              </div>

              {/* Rating */}
              {movie.imdbRating !== 'N/A' && (
                <div className={`inline-block rating-glow px-8 py-4 rounded-lg mb-8 ${getRatingColor(ratingLevel)}`} data-rating={ratingLevel}>
                  <div className="flex items-center gap-3">
                    <span className="text-5xl font-bold">{movie.imdbRating}</span>
                    <div className="text-sm">
                      <div className="font-bold">IMDb RATING</div>
                      <div className="text-gray-400">{movie.imdbVotes} votes</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Genre */}
              <div className="mb-8">
                <h3 className="text-inferno-orange font-bold text-lg mb-3 tracking-wider">GENRE</h3>
                <div className="flex flex-wrap gap-3">
                  {movie.Genre.split(', ').map((genre, index) => (
                    <span
                      key={index}
                      className="bg-inferno-darkGray border border-inferno-ember/40 px-6 py-3 rounded-lg text-sm font-bold"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>

              {/* Plot */}
              <div className="mb-8">
                <h3 className="text-inferno-orange font-bold text-lg mb-3 tracking-wider">PLOT</h3>
                <p className="text-gray-300 leading-relaxed text-base">{movie.Plot}</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Director */}
                {movie.Director !== 'N/A' && (
                  <div>
                    <h3 className="text-inferno-orange font-bold mb-2 tracking-wider">DIRECTOR</h3>
                    <p className="text-white">{movie.Director}</p>
                  </div>
                )}

                {/* Release Date */}
                {movie.Released !== 'N/A' && (
                  <div>
                    <h3 className="text-inferno-orange font-bold mb-2 tracking-wider">RELEASE DATE</h3>
                    <p className="text-white">{movie.Released}</p>
                  </div>
                )}

                {/* Cast */}
                {movie.Actors !== 'N/A' && (
                  <div className="lg:col-span-2">
                    <h3 className="text-inferno-orange font-bold mb-2 tracking-wider">CAST</h3>
                    <p className="text-white">{movie.Actors}</p>
                  </div>
                )}

                {/* Writers */}
                {movie.Writer !== 'N/A' && (
                  <div className="lg:col-span-2">
                    <h3 className="text-inferno-orange font-bold mb-2 tracking-wider">WRITERS</h3>
                    <p className="text-gray-300">{movie.Writer}</p>
                  </div>
                )}

                {/* Language */}
                {movie.Language !== 'N/A' && (
                  <div>
                    <h3 className="text-inferno-orange font-bold mb-2 tracking-wider">LANGUAGE</h3>
                    <p className="text-white">{movie.Language}</p>
                  </div>
                )}

                {/* Country */}
                {movie.Country !== 'N/A' && (
                  <div>
                    <h3 className="text-inferno-orange font-bold mb-2 tracking-wider">COUNTRY</h3>
                    <p className="text-white">{movie.Country}</p>
                  </div>
                )}

                {/* Awards */}
                {movie.Awards !== 'N/A' && movie.Awards !== 'N/A' && (
                  <div className="lg:col-span-2">
                    <h3 className="text-inferno-orange font-bold mb-2 tracking-wider">AWARDS</h3>
                    <p className="text-inferno-gold font-bold">{movie.Awards}</p>
                  </div>
                )}

                {/* Box Office */}
                {movie.BoxOffice && movie.BoxOffice !== 'N/A' && (
                  <div>
                    <h3 className="text-inferno-orange font-bold mb-2 tracking-wider">BOX OFFICE</h3>
                    <p className="text-inferno-gold text-2xl font-bold">{movie.BoxOffice}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
