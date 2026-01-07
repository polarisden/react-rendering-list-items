import "/src/components/Card.css";

function CardMovie(props) {
  return (
    <>
      <div className="card">
        <div className="box-image">
          <img
            src={props.image || "https://img.freepik.com/free-vector/flat-design-no-data-illustration_23-2150527136.jpg?ga=GA1.1.243752545.1765165593&semt=ais_hybrid&w=740&q=80"}
            className="img"
            onError={e => {
              e.target.onerror = null;
              e.target.src = "https://img.freepik.com/free-vector/flat-design-no-data-illustration_23-2150527136.jpg?ga=GA1.1.243752545.1765165593&semt=ais_hybrid&w=740&q=80";
            }}
          />
        </div>
        <div className="box-content">
          <h3>Title: {props.title || "N/A"}</h3>
          <h3>Year: {(props?.year === undefined)? "N/A": (props.year.length === 5)? props.year.slice(0,4):props.year}</h3>
          <h3>Runtime: {(props?.runtime === undefined)? "N/A": (props.runtime === "1 min" || props.runtime === "N/A")? props.runtime : props.runtime + "s"}</h3>
          <div className="box-genre">
            <h3 className="genres-title">Genres:</h3>
            <p className="box-genre-list">
              {Array.isArray(props.genres) && props.genres.length > 0
                ? props.genres.map(value => <h1 className="genre" key={value}>{value}</h1>)
                : "N/A"}
            </p>
          </div>
          <h3>IMDB Ratings: {props.imdbRating  || "N/A"}</h3>
          <h3>IMDB Votes: {props.imdbVotes  || "N/A"}</h3>
        </div>
      </div>
    </>
  )
}

export default CardMovie