
import React from "react";

const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card">
      <img src={`${movie.image}`} alt={movie.movieName} className="movie-image" />
      <p>Episode: {movie.episode}</p>
      <h5>{movie.movieName}</h5>
    </div>
  );
};

export default MovieCard;
