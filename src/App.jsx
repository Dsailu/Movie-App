
import './css/App.css';
import NavBar from './components/NavBar';
import Fav from './pages/Fav';
import Home from './pages/Home';
import {Routes, Route} from "react-router-dom";
import {MovieFavsContext} from './context/MovieFavsContext';

function App() {
  return (
   <div>
   <MovieFavsContext>
  <NavBar/>
  <main className="main-content">
   <Routes>
   <Route path='/' element={<Home/>}/>    
   <Route path='/fav' element={<Fav/>}/>
    </Routes>
    </main>
</MovieFavsContext>
   </div>
  )
}

export default App
