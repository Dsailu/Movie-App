import "../css/MovieCard.css";
import { useMovieFavs } from '../context/MovieFavsContext';
function MovieCard({movie}){
  const {addFavorite, removeFavorite, isFavorite} = useMovieFavs();
  const isFav = isFavorite(movie.id);
    function onLikeBtnClick(e){
        e.preventDefault();
        if(isFav){
            removeFavorite(movie.id);
        } else {
            addFavorite(movie);
        } 

    }
 return(
<div className="movie-card">
 <div className="movie-poster">
  <img src={movie.image} alt={movie.title}/>
  <div className="movie-overlay">
    <button className={`favorite-btn ${isFav ? "active": ""}`} onClick={onLikeBtnClick}>
     ♥
    </button>
  </div>
 </div>
 <div className="movie-info">
 <h3 className="movie-title">{movie.title}
 </h3>
 <p className="movie-date">{movie.releaseDate}</p>
 </div>

</div>
 )
}
export default MovieCard;