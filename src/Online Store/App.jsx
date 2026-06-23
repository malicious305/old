import React, { useEffect } from 'react'
import { BrowserRouter as Router , Routes , Route } from 'react-router-dom'
import Products from './Online Store/Products'
import Navbar from './Online Store/Navbar'
import Cart from './Online Store/Cart'
import {useDispatch} from 'react-redux'
import {loadItemsFromStorage} from './Online Store/cartSlice'
const App = () => {
  const dispatch = useDispatch();
  useEffect(() =>{
    dispatch(loadItemsFromStorage());
  },[]);
  return (
    <div>
      <Router>
        <Navbar />
        <Routes>
          <Route path='/' element={<Products />} />
          <Route path='/products' element={<Products />} />
          <Route path='/cart' element={<Cart />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App