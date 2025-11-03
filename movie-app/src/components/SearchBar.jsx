import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search for movies..."
          className="flex-1 px-6 py-4 bg-black/60 border-2 border-ember/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-inferno-red focus:shadow-[0_0_20px_rgba(255,69,0,0.5)] transition-all duration-300 font-rajdhani text-lg"
        />
        <button
          type="submit"
          className="inferno-button px-8 py-4 rounded-lg font-metal font-bold text-white text-lg tracking-wider hover:scale-105 transition-transform duration-300"
        >
          SEARCH
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
