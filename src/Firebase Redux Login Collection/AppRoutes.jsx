import React from 'react'
import Auth from './Auth'
import Home from './Home'
import { Navigate } from 'react-router-dom'
import {useSelector} from 'react-redux'
import {Routes , Route} from 'react-router-dom'
const AppRoutes = () => {
    const {loading , isLogged} = useSelector(state => state.user);

    if(loading){
      return <h1>Loading...</h1>
    }

    if(isLogged){
      return(
        <Routes>
          <Route path='/home' element={<Home />} />
          <Route path='*' element={<Navigate to='/home' />} />
        </Routes>
      )
    }

  return (
    <Routes>
      <Route path='/' element={<Auth />} />
      <Route path='*' element={<Navigate to='/'/>} />
    </Routes>
  )
}

export default AppRoutes