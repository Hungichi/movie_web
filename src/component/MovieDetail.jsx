
import React from "react";

const MovieDetail = ({ movie }) => {
  if (!movie) return <p>Please select a movie.</p>;

  return (
    <div className="movie-detail">
      <h2>{movie.movieName}</h2>
      <img src={`${movie.image}`} alt={movie.movieName} />
      <p>Episode: {movie.episode}</p>
      <p>{movie.description}</p>
    </div>
  );
};

export default MovieDetail;
