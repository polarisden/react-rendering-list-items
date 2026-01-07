import "./App.css";
import movies from "./data/movies";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        <h1>Movie List Section</h1>
        {movies.map((movie) => (
          <div className="movie-card" key={movie}>
            <img src={movie.image} alt={movie.title} className="movie-image" />

            <div className="movie-info">
              <h2 className="movie-title">Title: {movie.title}</h2>
              <span>Year: {movie.year ? movie.year.slice(0,4) : "N/A"}</span>
              <span>
                Runtime:{" "}
                {movie.runtime != "N/A" ? `${movie.runtime.split(" ")[0]} Mins` : "N/A"}
              </span>

              <div className="movie-genres">
                Genres:
                {movie.genres.map((genre) => (
                  <span className="genre-badge" key={genre}>
                    {genre}
                  </span>
                ))}
              </div>

              <span>IMDB Ratings: {movie.imdbRating || "N/A"}</span>
              <span>IMDB Votes: {movie.imdbVotes || "N/A"}</span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default App;
