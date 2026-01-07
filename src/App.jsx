import "./App.css";
import CardMovie from "./components/CardMovie";
import movies from "./data/movies";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        <h1 className="box-title">Movie List Section</h1>
        {movies.map((value) => <CardMovie key={value.title} image={value.image} title={value.title} year={value.year} runtime={value.runtime} imdbRating={value.imdbRating} imdbVotes={value.imdbVotes} genres={value.genres}/>)}
      </section>
    </div>
  );
}

export default App;
