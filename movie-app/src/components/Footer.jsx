import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-4 text-center border-t border-ember/30 mt-16">
      <div className="max-w-7xl mx-auto">
        <p className="text-gray-400 font-rajdhani text-sm md:text-base">
          © {currentYear} <span className="text-inferno-orange font-bold">CINEMATIC INFERNO</span>
        </p>
        <p className="text-gray-500 font-rajdhani text-xs md:text-sm mt-2">
          Powered by OMDb API | All movie data and images are property of their respective owners
        </p>
      </div>
    </footer>
  );
};

export default Footer;
