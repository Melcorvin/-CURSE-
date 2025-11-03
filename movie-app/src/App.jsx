import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import MovieList from './components/MovieList';
import MovieDetails from './components/MovieDetails';
import Footer from './components/Footer';

const API_KEY = '6d9c4a5f';
const API_URL = 'http://www.omdbapi.com/';

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch movies function
  const fetchMovies = async (searchTerm) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`${API_URL}?apikey=${API_KEY}&s=${searchTerm}`);
      const data = await response.json();

      if (data.Response === 'True') {
        setMovies(data.Search);
      } else {
        setMovies([]);
        setError(data.Error || 'No movies found');
      }
    } catch (err) {
      setError('Failed to fetch movies. Please try again.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  // Load default movies on mount
  useEffect(() => {
    fetchMovies('Avengers');
  }, []);

  // Home page component
  const HomePage = () => (
    <>
      <SearchBar onSearch={fetchMovies} />
      <MovieList movies={movies} loading={loading} error={error} />
    </>
  );

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
