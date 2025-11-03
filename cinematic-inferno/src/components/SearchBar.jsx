import { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-6 sm:py-8">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative group">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for movies... (e.g., Matrix, Inception)"
            className="w-full px-6 py-4 sm:py-5 bg-inferno-darkGray text-white rounded-lg
                     border-2 border-inferno-ember/40
                     focus:border-inferno-flame focus:outline-none
                     transition-all duration-300
                     shadow-ember
                     group-hover:shadow-ember-lg
                     placeholder-gray-500
                     text-sm sm:text-base"
          />
          <button
            type="submit"
            className="absolute right-3 top-1/2 -translate-y-1/2
                     bg-gradient-to-r from-inferno-ember to-inferno-flame
                     text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg
                     font-bold text-sm sm:text-base tracking-wider
                     hover:shadow-flame
                     transition-all duration-300
                     hover:scale-105
                     active:scale-95"
          >
            SEARCH
          </button>
        </div>

        {/* Ember glow effect */}
        <div className="absolute -inset-1 bg-ember-glow rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl"></div>
      </form>
    </div>
  );
};

export default SearchBar;
