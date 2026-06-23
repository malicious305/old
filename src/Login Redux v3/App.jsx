import React, { useEffect } from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import AppRoutes from './Login Redux v3/AppRoutes'
import {loadFromLocalStorage} from './Login Redux v3/userSlice'
import { useDispatch } from 'react-redux'
const App = () => {
  const dispatch = useDispatch();
  useEffect(() =>{
    dispatch(loadFromLocalStorage());
  },[]);
  return (
    <div>
      <Router>
        <AppRoutes />
      </Router>
    </div>
  )
}

export default App