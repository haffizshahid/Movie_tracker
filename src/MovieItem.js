import React from "react";

function MovieItem({ movie, deleteMovie }) {
  return (
    <div className="movie-card">
      <div>
        <h4>{movie.title}</h4>
        <p>Rating: {movie.rating}/5</p>
      </div>
      <button onClick={() => deleteMovie(movie.id)}>Delete</button>
    </div>
  );
}

export default MovieItem;