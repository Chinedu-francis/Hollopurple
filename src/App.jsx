import './Css/index.css';
import Home from './pages/Home';
import NavBar from './Components/NavBar';
import { Routes, Route } from 'react-router-dom';
import { MovieProvider } from './Context/MovieContext';
import Favorites from './pages/Favorites';

function App() {

  return (
    <MovieProvider>
      <NavBar />
      <main className='main-content'>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/Favorites' element={<Favorites />} />
      </Routes>
    </main>
    </MovieProvider>
  )
}

export default App;
