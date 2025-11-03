import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `http://www.omdbapi.com/?apikey=6d9c4a5f&i=${id}&plot=full`
        );
        const data = await response.json();

        if (data.Response === 'True') {
          setMovie(data);
          setError(null);
        } else {
          setError(data.Error || 'Movie not found');
        }
      } catch (err) {
        setError('Failed to fetch movie details');
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id]);

  const getRatingClass = (rating) => {
    const score = parseFloat(rating);
    if (isNaN(score)) return 'rating-cold';
    if (score >= 7.5) return 'rating-hot';
    if (score >= 6.0) return 'rating-warm';
    return 'rating-cold';
  };

  const getTrailerUrl = (title, year) => {
    // Generate YouTube search URL for trailer
    const searchQuery = encodeURIComponent(`${title} ${year} official trailer`);
    return `https://www.youtube.com/results?search_query=${searchQuery}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <div className="loading-spinner mb-4"></div>
        <p className="text-inferno-orange font-metal text-xl">Loading movie details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <p className="text-red-500 font-metal text-2xl mb-4">⚠️ {error}</p>
        <button
          onClick={() => navigate('/')}
          className="inferno-button px-6 py-3 rounded-lg font-metal font-bold text-white"
        >
          BACK TO HOME
        </button>
      </div>
    );
  }

  if (!movie) return null;

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="mb-6 px-6 py-3 bg-black/60 border-2 border-ember/50 rounded-lg text-white font-metal hover:border-inferno-red hover:shadow-[0_0_20px_rgba(255,69,0,0.5)] transition-all duration-300"
        >
          ← BACK
        </button>

        {/* Movie Header Section */}
        <div className="ember-card rounded-lg overflow-hidden mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
            {/* Poster */}
            <div className="md:col-span-1">
              {movie.Poster && movie.Poster !== 'N/A' ? (
                <img
                  src={movie.Poster}
                  alt={movie.Title}
                  className="w-full rounded-lg shadow-[0_0_30px_rgba(255,69,0,0.4)]"
                />
              ) : (
                <div className="w-full aspect-[2/3] bg-gradient-to-br from-gray-800 to-black rounded-lg flex items-center justify-center">
                  <span className="text-gray-500 text-xl font-metal">NO POSTER</span>
                </div>
              )}
            </div>

            {/* Movie Info */}
            <div className="md:col-span-2 flex flex-col justify-between">
              <div>
                <h1 className="font-metal text-3xl md:text-5xl font-black text-white mb-4 flicker-text">
                  {movie.Title}
                </h1>

                <div className="flex flex-wrap gap-3 mb-6">
                  <span className="px-4 py-2 bg-gradient-to-r from-inferno-red/30 to-inferno-orange/30 border border-ember/50 rounded-full text-sm font-bold text-white">
                    {movie.Year}
                  </span>
                  <span className="px-4 py-2 bg-gradient-to-r from-inferno-red/30 to-inferno-orange/30 border border-ember/50 rounded-full text-sm font-bold text-white">
                    {movie.Rated}
                  </span>
                  <span className="px-4 py-2 bg-gradient-to-r from-inferno-red/30 to-inferno-orange/30 border border-ember/50 rounded-full text-sm font-bold text-white">
                    {movie.Runtime}
                  </span>
                </div>

                {/* IMDb Rating */}
                {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                  <div className="mb-6">
                    <div className={`inline-block px-6 py-3 rounded-lg ${getRatingClass(movie.imdbRating)}`}>
                      <span className="font-metal text-2xl font-bold text-white">
                        ⭐ {movie.imdbRating}/10
                      </span>
                      <span className="text-gray-300 text-sm ml-2">
                        ({movie.imdbVotes} votes)
                      </span>
                    </div>
                  </div>
                )}

                {/* Genre */}
                {movie.Genre && (
                  <div className="mb-4">
                    <h3 className="font-metal text-inferno-orange text-lg mb-2">GENRE</h3>
                    <div className="flex flex-wrap gap-2">
                      {movie.Genre.split(', ').map((genre, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-black/60 border border-ember/30 rounded text-sm text-white"
                        >
                          {genre}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Release Date */}
                {movie.Released && movie.Released !== 'N/A' && (
                  <div className="mb-4">
                    <h3 className="font-metal text-inferno-orange text-lg mb-2">RELEASE DATE</h3>
                    <p className="text-white font-rajdhani text-lg">{movie.Released}</p>
                  </div>
                )}
              </div>

              {/* Trailer Button */}
              <div className="mt-6">
                <a
                  href={getTrailerUrl(movie.Title, movie.Year)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inferno-button inline-block px-8 py-4 rounded-lg font-metal font-bold text-white text-lg tracking-wider"
                >
                  🎬 WATCH TRAILER
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Plot Section */}
        {movie.Plot && movie.Plot !== 'N/A' && (
          <div className="ember-card rounded-lg p-6 mb-8">
            <h2 className="font-metal text-2xl text-inferno-orange mb-4">PLOT</h2>
            <p className="text-gray-300 font-rajdhani text-lg leading-relaxed">
              {movie.Plot}
            </p>
          </div>
        )}

        {/* Cast & Crew Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Director */}
          {movie.Director && movie.Director !== 'N/A' && (
            <div className="ember-card rounded-lg p-6">
              <h3 className="font-metal text-xl text-inferno-orange mb-3">DIRECTOR</h3>
              <p className="text-white font-rajdhani text-lg">{movie.Director}</p>
            </div>
          )}

          {/* Writer */}
          {movie.Writer && movie.Writer !== 'N/A' && (
            <div className="ember-card rounded-lg p-6">
              <h3 className="font-metal text-xl text-inferno-orange mb-3">WRITER</h3>
              <p className="text-white font-rajdhani text-lg">{movie.Writer}</p>
            </div>
          )}
        </div>

        {/* Cast */}
        {movie.Actors && movie.Actors !== 'N/A' && (
          <div className="ember-card rounded-lg p-6 mb-8">
            <h3 className="font-metal text-xl text-inferno-orange mb-3">CAST</h3>
            <div className="flex flex-wrap gap-3">
              {movie.Actors.split(', ').map((actor, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-black/60 border border-ember/30 rounded-lg text-white font-rajdhani"
                >
                  {actor}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Additional Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Language */}
          {movie.Language && movie.Language !== 'N/A' && (
            <div className="ember-card rounded-lg p-6">
              <h3 className="font-metal text-lg text-inferno-orange mb-2">LANGUAGE</h3>
              <p className="text-white font-rajdhani">{movie.Language}</p>
            </div>
          )}

          {/* Country */}
          {movie.Country && movie.Country !== 'N/A' && (
            <div className="ember-card rounded-lg p-6">
              <h3 className="font-metal text-lg text-inferno-orange mb-2">COUNTRY</h3>
              <p className="text-white font-rajdhani">{movie.Country}</p>
            </div>
          )}

          {/* Awards */}
          {movie.Awards && movie.Awards !== 'N/A' && (
            <div className="ember-card rounded-lg p-6">
              <h3 className="font-metal text-lg text-inferno-orange mb-2">AWARDS</h3>
              <p className="text-white font-rajdhani">{movie.Awards}</p>
            </div>
          )}
        </div>

        {/* Ratings from different sources */}
        {movie.Ratings && movie.Ratings.length > 0 && (
          <div className="ember-card rounded-lg p-6 mt-8">
            <h3 className="font-metal text-xl text-inferno-orange mb-4">RATINGS</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {movie.Ratings.map((rating, index) => (
                <div
                  key={index}
                  className="bg-black/60 border border-ember/30 rounded-lg p-4 text-center"
                >
                  <p className="text-gray-400 text-sm mb-2">{rating.Source}</p>
                  <p className="text-white font-metal text-xl font-bold">{rating.Value}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetails;
