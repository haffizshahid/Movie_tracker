import React, { useState, useEffect } from "react";
import MovieItem from "./MovieItem";

function Home() {
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState("");
  const [rating, setRating] = useState("");

  // Load movies from localStorage
  useEffect(() => {
    const savedMovies = JSON.parse(localStorage.getItem("movies"));
    if (savedMovies) {
      setMovies(savedMovies);
    }
  }, []);

  // Save movies to localStorage
  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movies));
  }, [movies]);

  const addMovie = (e) => {
    e.preventDefault();
    if (title === "" || rating === "") return;

    const newMovie = {
      id: Date.now(),
      title,
      rating
    };

    setMovies([...movies, newMovie]);
    setTitle("");
    setRating("");
  };

  const deleteMovie = (id) => {
    const updatedMovies = movies.filter(movie => movie.id !== id);
    setMovies(updatedMovies);
  };

  return (
    <div classname="container">
      <h3>Add Movie</h3>

      {/* FORM */}
      <form onSubmit={addMovie}>
        <input
          type="text"
          placeholder="Movie Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
  type="number"
  placeholder="Rating (1-5)"
  value={rating}
  onChange={(e) => setRating(e.target.value)}
  min="1"
  max="5"
  step="0.1"
/>

        <button type="submit">Add</button>
      </form>

      <h3>Movie List</h3>

      {/* CONDITIONAL RENDERING */}
      {movies.length === 0 ? (
        <p>No movies added</p>
      ) : (
        movies.map((movie) => (
          <MovieItem
            key={movie.id}   // List & Key
            movie={movie}
            deleteMovie={deleteMovie}
          />
        ))
      )}
    </div>
  );
}

export default Home;