import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();
  const [sparks, setSparks] = useState([]);

  const handleMouseEnter = () => {
    // Create spark effect
    const newSparks = Array.from({ length: 6 }, (_, i) => ({
      id: Date.now() + i,
      left: Math.random() * 100,
      delay: Math.random() * 0.3,
    }));
    setSparks(newSparks);

    // Clear sparks after animation
    setTimeout(() => setSparks([]), 1000);
  };

  const handleClick = () => {
    navigate(`/movie/${movie.imdbID}`);
  };

  const getRatingLevel = (rating) => {
    const numRating = parseFloat(rating);
    if (numRating >= 7) return 'high';
    if (numRating >= 5) return 'medium';
    return 'low';
  };

  const posterUrl = movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450/1a1a1a/ff4400?text=No+Poster';

  return (
    <div
      className="group relative cursor-pointer transform transition-all duration-300 hover:scale-105"
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
    >
      {/* Sparks animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-lg">
        {sparks.map((spark) => (
          <div
            key={spark.id}
            className="absolute bottom-0 w-1 h-1 bg-inferno-ember rounded-full animate-spark"
            style={{
              left: `${spark.left}%`,
              animationDelay: `${spark.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Card container */}
      <div className="glass-card rounded-lg overflow-hidden shadow-lg hover:shadow-ember-lg transition-all duration-300 ember-border">
        {/* Poster */}
        <div className="relative overflow-hidden aspect-[2/3] bg-inferno-charcoal">
          <img
            src={posterUrl}
            alt={movie.Title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />

          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <p className="text-inferno-orange text-sm font-bold">CLICK TO VIEW DETAILS</p>
            </div>
          </div>
        </div>

        {/* Movie info */}
        <div className="p-4 bg-gradient-to-b from-inferno-darkGray to-black">
          <h3 className="text-white font-bold text-sm sm:text-base line-clamp-2 mb-2 tracking-wide">
            {movie.Title}
          </h3>

          <div className="flex justify-between items-center">
            <span className="text-inferno-orange text-xs sm:text-sm font-bold">
              {movie.Year}
            </span>

            <span className="text-inferno-flame text-xs sm:text-sm uppercase tracking-wider">
              {movie.Type}
            </span>
          </div>
        </div>
      </div>

      {/* Ambient glow effect */}
      <div className="absolute -inset-1 bg-ember-glow rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl"></div>
    </div>
  );
};

export default MovieCard;
