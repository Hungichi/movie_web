import React, { useState } from "react";
import MovieList from "./component/MovieList";
import MovieDetail from "./component/MovieDetail";
import './App.css';

const App = () => {
  const [selectedMovie, setSelectedMovie] = useState(null);

  const handleSelectMovie = (movie) => {
    setSelectedMovie(movie);
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">Anonime</div>
        <ul className="nav-links">
          <li><a href="#">Home</a></li>
          <li><a href="#">List Anime</a></li>
        </ul>
        <div className="search-bar">
          <input type="text" placeholder="Search anime or movie" />
        </div>
      </nav>

      <div className="explore-header">
        <h2>Explore</h2>
        <h6>What you gonna watch today</h6>
      </div>

      <div className="explore-section">
        <div className="explore-banner">
          <h2>Weather With You</h2>
          <p>Come experience the world of Hodaka and Hina...</p>
        </div>
      </div>

      <div className="new-release-section">
        <h3>New Release</h3>
        <MovieList onSelectMovie={handleSelectMovie} />
      </div>

      <MovieDetail movie={selectedMovie} />
    </div>
  );
};

export default App;

