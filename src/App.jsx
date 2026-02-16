import { useState, useEffect } from "react";
import "./App.css";
import SearchBar from "./SearchBar";
import MovieCard from "./MovieCard";

function App() {
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // API key for OMDB API (free demo key)
  const API_KEY = "b9bd48a6";
  const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}`;

  // Search movies using the OMDB API
  const searchMovies = async (searchTerm) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}&s=${searchTerm}`);
      const data = await response.json();

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setError(data.Error);
        setMovies([]);
      }
    } catch (err) {
      setError("Failed to fetch movies. Please try again.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  // Load initial movies on component mount
  useEffect(() => {
    searchMovies("avengers");
  }, []);

  // Add movie to favorites
  const addToFavorites = (movie) => {
    if (!favorites.find((fav) => fav.imdbID === movie.imdbID)) {
      setFavorites([...favorites, movie]);
    }
  };

  // Remove movie from favorites
  const removeFromFavorites = (movie) => {
    setFavorites(favorites.filter((fav) => fav.imdbID !== movie.imdbID));
  };

  // Check if a movie is in favorites
  const isFavorite = (movie) => {
    return favorites.some((fav) => fav.imdbID === movie.imdbID);
  };

  // Reset to home page
  const handleHomeClick = () => {
    searchMovies("avengers");
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1 onClick={handleHomeClick} className="app-title">
          🎬 Movie Search App
        </h1>
        <SearchBar onSearch={searchMovies} />
      </header>

      <main className="app-main">
        {loading && <p className="message">Loading movies...</p>}
        {error && <p className="error-message">{error}</p>}

        {/* Search Results Section */}
        {movies.length > 0 && (
          <section className="movies-section">
            <h2>Search Results</h2>
            <div className="movies-grid">
              {movies.map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                  onAddFavorite={addToFavorites}
                  onRemoveFavorite={removeFromFavorites}
                  isFavorite={isFavorite(movie)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Favorites Section */}
        {favorites.length > 0 && (
          <section className="movies-section favorites-section">
            <h2>⭐ My Favorites ({favorites.length})</h2>
            <div className="movies-grid">
              {favorites.map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                  onAddFavorite={addToFavorites}
                  onRemoveFavorite={removeFromFavorites}
                  isFavorite={true}
                />
              ))}
            </div>
          </section>
        )}

        {!loading && !error && movies.length === 0 && (
          <p className="message">Search for your favorite movies!</p>
        )}
      </main>
    </div>
  );
}

export default App;
