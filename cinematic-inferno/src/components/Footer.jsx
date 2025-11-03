const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="glass-card border-t border-inferno-ember/30 mt-auto">
      <div className="container mx-auto px-4 py-6 sm:py-8">
        <div className="text-center">
          <h3 className="text-xl sm:text-2xl text-metal molten-text mb-2">
            🔥 CINEMATIC INFERNO
          </h3>
          <p className="text-gray-400 text-xs sm:text-sm mb-4">
            Where Movies Burn Bright
          </p>
          <div className="border-t border-inferno-ember/20 pt-4">
            <p className="text-gray-500 text-xs sm:text-sm">
              &copy; {currentYear} Cinematic Inferno. All rights reserved.
            </p>
            <p className="text-gray-600 text-xs mt-2">
              Powered by OMDb API
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
