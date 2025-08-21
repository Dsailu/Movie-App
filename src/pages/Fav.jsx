import React from 'react'
import '../css/Favourites.css';
import { useMovieFavs } from '../context/MovieFavsContext';
import MovieCard from '../components/MovieCard';
const Fav = () => {
  const { favorites } = useMovieFavs();
  if (favorites?.length>0) {   
    return (
      <div className="favorites-list">
        {favorites.map(movie => (
          <MovieCard key={movie.id} movie={movie} />    
        ))}
      </div>
    )
  }
  return (
    <div className="favorites-empty">
      <h2>No Favorite Movies Yet</h2>
      <p>Start adding movies to your favorites and they will appear here!</p>
    </div>
  )
}


export default Fav
