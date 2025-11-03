const API_KEY = '6d9c4a5f';
const BASE_URL = 'http://www.omdbapi.com/';

export const searchMovies = async (searchTerm) => {
  try {
    const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${searchTerm}`);
    const data = await response.json();

    if (data.Response === 'True') {
      return data.Search;
    } else {
      return [];
    }
  } catch (error) {
    console.error('Error fetching movies:', error);
    return [];
  }
};

export const getMovieDetails = async (imdbID) => {
  try {
    const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`);
    const data = await response.json();

    if (data.Response === 'True') {
      return data;
    } else {
      return null;
    }
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return null;
  }
};

// Fetch multiple movies by search term for the home page
export const getDefaultMovies = async () => {
  return await searchMovies('Avengers');
};
