import "./App.css";
import movies from "./data/movies";
import MovieListSection from "./component/MovieSection/MovieListSection";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        <MovieListSection movies={movies} />
      </section>
    </div>
  );
}

export default App;
