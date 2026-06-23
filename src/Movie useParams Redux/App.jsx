import React, { useEffect } from 'react'
import { BrowserRouter as Router , Routes , Route } from 'react-router-dom'
import Navbar from './Movie useParams Redux/Navbar'
import Home from './Movie useParams Redux/Home'
import Favorites from './Movie useParams Redux/Favorites'
import Details from './Movie useParams Redux/Details'
import { loadFromStorage } from './Movie useParams Redux/favoritesSlice'
import {useDispatch} from 'react-redux'
const App = () => {
  const dispatch = useDispatch();
  useEffect(() =>{dispatch(loadFromStorage())},[dispatch]);
  return (
    <div>
        <Router>
          <Navbar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/home' element={<Home />} />
            <Route path='/favorites' element={<Favorites />} />
            <Route path='/details/:id' element={<Details />} />
          </Routes>
        </Router>
    </div>
  )
}

export default App