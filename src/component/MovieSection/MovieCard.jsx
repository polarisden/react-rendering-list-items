import "./MovieCard.css";

const MovieCard = ({ movie }) => {
  // Default values if movie prop is not provided
  const movieData = movie || {
    title: "Avatar",
    year: "2009",
    runtime: "162 min",
    image:
      "https://images-na.ssl-images-amazon.com/images/M/MV5BMjEyOTYyMzUxNl5BMl5BanBnXkFtZTcwNTg0MTUzNA@@._V1_SX1500_CR0,0,1500,999_AL_.jpg",
    genres: ["Action", "Adventure", "Fantasy"],
    imdbRating: "7.9",
    imdbVotes: "890,617",
  };

  // Format runtime: convert "162 min" to "162 Mins"
  const formattedRuntime =
    movieData.runtime && movieData.runtime !== "N/A"
      ? movieData.runtime.replace("min", "Mins")
      : movieData.runtime || "N/A";

  return (
    <article className="movie-card">
        <img
          src={movieData.image}
          alt={movieData.title}
          className="movie-card-image"
        />
        <section className="movie-card-info">
          <div className="movie-card-info-item">
            <span className="movie-card-title">Title: {movieData.title}</span>
          </div>
          <div className="movie-card-info-item">
            <span className="movie-card-title">Year: {movieData.year}</span>
          </div>
          <div className="movie-card-info-item">
            <span className="movie-card-title">Runtime: {formattedRuntime}</span>
          </div>
          <div className="movie-card-info-item">
            <span className="movie-card-title">Genres: </span>
            <div className="movie-card-genres">
              {movieData.genres.map((genre, index) => (
                <span key={index} className="movie-card-genre-tag">
                  {genre}
                </span>
              ))}
            </div>
          </div>
          <div className="movie-card-info-item">
            <span className="movie-card-title">
              IMDB Ratings: {movieData.imdbRating || "N/A"}
            </span>
          </div>
          <div className="movie-card-info-item">
            <span className="movie-card-title">
              IMDB Votes: {movieData.imdbVotes || "N/A"}
            </span>
          </div>
        </section>
    </article>
  );
};

export default MovieCard;
