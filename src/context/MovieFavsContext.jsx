import React from 'react'
import { createContext, useState, useContext, useEffect } from 'react'

export const MovieFavoriteContext = createContext()

export const useMovieFavs = () => {
    return useContext(MovieFavoriteContext)
}

export const MovieFavsContext = ({children}) => {
    const [favorites, setFavorites] = useState([])
    useEffect(() => {
        const storedFavorites = JSON.parse(localStorage.getItem('movieFavorites')) || []
        setFavorites(storedFavorites)
    }, [])

    useEffect(() => {
        localStorage.setItem('movieFavorites', JSON.stringify(favorites))
    }, [favorites])

    const addFavorite = (movie) => {
        setFavorites([...favorites, movie])
    }       
    const removeFavorite = (movieId) => {
        setFavorites(favorites.filter(movie => movie.id !== movieId))
    }
    const isFavorite = (movieId) => {
        return favorites.some(movie => movie.id === movieId)
    }   
    const value={ favorites, 
        addFavorite, 
        removeFavorite, 
        isFavorite }
  return (
    <MovieFavoriteContext.Provider value = {value}>
    {children }
    </MovieFavoriteContext.Provider> 
  )
}


