import React from 'react'
import Auth from './Auth'
import Home from './Home'
import {useSelector} from 'react-redux'
import {Routes , Route} from 'react-router-dom'
import { Navigate } from 'react-router-dom'
const AppRoutes = () => {
    const {isLogged , loading} = useSelector(state => state.user);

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
        <Route path='/auth' element={<Auth />} />
        <Route path='*' element={<Navigate to='/auth' />} />
    </Routes>
  )
}

export default AppRoutes