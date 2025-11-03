import { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import MovieList from '../components/MovieList';
import { searchMovies, getDefaultMovies } from '../services/api';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load default movies on component mount
    const loadDefaultMovies = async () => {
      setLoading(true);
      const defaultMovies = await getDefaultMovies();
      setMovies(defaultMovies);
      setLoading(false);
    };

    loadDefaultMovies();
  }, []);

  const handleSearch = async (searchTerm) => {
    setLoading(true);
    const results = await searchMovies(searchTerm);
    setMovies(results);
    setLoading(false);
  };

  return (
    <div className="min-h-screen smoke-bg">
      <SearchBar onSearch={handleSearch} />
      <MovieList movies={movies} loading={loading} />
    </div>
  );
};

export default Home;
