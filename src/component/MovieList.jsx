import React from "react";
import movies from "../data/movie";

const MovieList = ({ onSelectMovie }) => {
  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <div key={movie.id} className="movie-card" onClick={() => onSelectMovie(movie)}>
          <img src={`${movie.image}`} alt={movie.movieName} />
          <p>Episode: {movie.episode}</p>
          <h5>{movie.movieName}</h5>
          
        </div>
      ))}
    </div>
  );
};

export default MovieList;