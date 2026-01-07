import "/src/Card.css";

function CardMovie(props) {
  return (
    <>
      <div className="card">
        <div className="box-image">
          <img src={props.image} className="img"/>
        </div>
        <div className="box-content">
          <h3>Title: {props.title}</h3>
          <h3>Year: {props.year}</h3>
          <h3>Runtime: {props.runtime}</h3>
          <div className="box-genre">
            <h3 className="genres-title">Genres:</h3>
            <p className="box-genre-list">{props.genres.map(value => <h1 className="genre">{value}</h1>)}</p>
          </div>
          <h3>IMDB Ratings: {props.imdbRating}</h3>
          <h3>IMDB Votes: {props.imdbVotes}</h3>
        </div>
      </div>
    </>
  )
}

export default CardMovie