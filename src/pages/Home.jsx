import React, { use } from 'react'
import { useState, useEffect } from 'react'
import MovieCard from '../components/MovieCard';
import "../css/Home.css"
import { searchMovies, getMovies } from '../services/Api'; 
import image1 from '../assets/image1.jpeg';
import image2 from '../assets/image2.jpg';
import image3 from '../assets/image3.jpg';
import image4 from '../assets/image4.jpg';


const Home = () => {
    const [searchinput, onSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMovies = async () => {
            setLoading(true);   
            try {
                const response = await getMovies();
                setMovies(response);
                console.log(response)
            } catch (error) {
              console.log(error);
                setError(error.message);
            } finally {
                setLoading(false);
            } 
        };
        fetchMovies();
    }, []);
    const handleSearch = async (query) => {
        setSearchQuery(query);
        setLoading(true);
        setError(null);   
        try {
            const results = await searchMovies(query);
            setMovies(results);
            setError(null);
        } catch (error) {
          console.log(error)
            setError(error.message);
        } finally {     
            setLoading(false);
        }   
    };
    const movieList = 
        [{id: 1, title : "War2", releaseDate  : "2025", image : image2},
        {id: 2, title : "Hanuman", releaseDate  : "2024", image : image1},
        {id: 3, title : "Narasimha", releaseDate  : "2025", image : image3},
        {id: 4, title : "Coolie", releaseDate  : "2025", image : image4}  ];
    
    
  return (
    <div className="home">
    <form className='search-form' onSubmit={(e)=>{e.preventDefault(); handleSearch(searchinput)}}>
      <input 
      type='text'
      placeholder='search here...'
      className='search-input'
      value={searchinput}
      onChange={(e)=>onSearchInput(e.target.value)}/>
      <button className='search-button'>Search</button>
      </form>
      <div className='movies-grid'>
      {movieList.map((object)=> object.title.toLowerCase().startsWith(searchinput) &&
        (<MovieCard movie = {object} key = {object.id}/>)
      )}
      </div>
    
    </div>
  )
}

export default Home
