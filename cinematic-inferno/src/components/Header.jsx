import { useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 glass-card border-b border-inferno-ember/30">
      <div className="container mx-auto px-4 py-4 sm:py-6">
        <div className="flex items-center justify-between">
          <div
            className="cursor-pointer"
            onClick={() => navigate('/')}
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl text-metal molten-text tracking-wider">
              🔥 CINEMATIC INFERNO
            </h1>
            <p className="text-xs sm:text-sm text-inferno-orange mt-1 tracking-widest">
              WHERE MOVIES BURN BRIGHT
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
