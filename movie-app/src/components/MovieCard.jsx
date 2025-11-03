import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  const [showEmbers, setShowEmbers] = useState(false);

  const handleMouseEnter = () => {
    setShowEmbers(true);
  };

  const handleMouseLeave = () => {
    setShowEmbers(false);
  };

  return (
    <Link to={`/movie/${movie.imdbID}`} className="block">
      <div
        className="ember-card rounded-lg overflow-hidden cursor-pointer relative group"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Ember particles on hover */}
        {showEmbers && (
          <>
            <div className="ember-particle" style={{ top: '10%', left: '20%', animationDelay: '0s' }}></div>
            <div className="ember-particle" style={{ top: '30%', right: '15%', animationDelay: '0.5s' }}></div>
            <div className="ember-particle" style={{ bottom: '20%', left: '30%', animationDelay: '1s' }}></div>
            <div className="ember-particle" style={{ top: '50%', right: '25%', animationDelay: '1.5s' }}></div>
          </>
        )}

        {/* Movie Poster */}
        <div className="relative overflow-hidden h-80 md:h-96">
          {movie.Poster && movie.Poster !== 'N/A' ? (
            <img
              src={movie.Poster}
              alt={movie.Title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-gray-800 to-black flex items-center justify-center">
              <span className="text-gray-500 text-xl font-metal">NO POSTER</span>
            </div>
          )}
          
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
        </div>

        {/* Movie Info */}
        <div className="p-4">
          <h3 className="font-metal text-lg md:text-xl font-bold text-white mb-2 line-clamp-2 group-hover:text-inferno-orange transition-colors duration-300">
            {movie.Title}
          </h3>
          <div className="flex justify-between items-center">
            <span className="text-gray-400 font-rajdhani text-sm md:text-base">
              {movie.Year}
            </span>
            <span className="px-3 py-1 bg-gradient-to-r from-inferno-red/30 to-inferno-orange/30 border border-ember/50 rounded-full text-xs md:text-sm font-bold text-white">
              {movie.Type?.toUpperCase() || 'MOVIE'}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
