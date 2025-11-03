import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="py-6 px-4 text-center relative">
      <Link to="/" className="no-underline">
        <h1 className="font-metal text-4xl md:text-6xl font-black text-white mb-2 flicker-text">
          🔥 CINEMATIC INFERNO 🔥
        </h1>
      </Link>
      <div className="inline-block mt-4 px-6 py-2 bg-gradient-to-r from-inferno-red to-inferno-orange rounded-lg flicker-text">
        <span className="font-metal text-xl md:text-2xl font-bold tracking-wider">
          NOW SHOWING
        </span>
      </div>
    </header>
  );
};

export default Header;
