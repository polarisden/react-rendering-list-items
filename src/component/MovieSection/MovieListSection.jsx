import "./MovieListSection.css";
import MovieCard from "./MovieCard";

const MovieListSection = ({ movies }) => {
  return (
    <div className="movie-list-section">
      <h1>Movie List Section</h1>
      {movies.map((movie, index) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default MovieListSection;