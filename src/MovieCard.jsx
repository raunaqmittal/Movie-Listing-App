import React from "react";

const MovieCard = ({ movie, onAddFavorite, onRemoveFavorite, isFavorite }) => {
  const placeholderImage = "https://via.placeholder.com/300x450?text=No+Image";

  return (
    <div className="movie-card">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : placeholderImage}
        alt={movie.Title}
        className="movie-poster"
      />
      <div className="movie-info">
        <h3>{movie.Title}</h3>
        <p className="movie-year">{movie.Year}</p>
        {isFavorite ? (
          <button
            className="btn btn-remove"
            onClick={() => onRemoveFavorite(movie)}
          >
            Remove from Favorites
          </button>
        ) : (
          <button className="btn btn-add" onClick={() => onAddFavorite(movie)}>
            Add to Favorites
          </button>
        )}
      </div>
    </div>
  );
};

export default MovieCard;
