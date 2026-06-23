import React from 'react'
import Login from './Login'
import Home from './Home'
import {useSelector} from 'react-redux'
import {Routes , Route} from 'react-router-dom'
import { Navigate } from 'react-router-dom'
const AppRoutes = () => {
    const {isLogged , loading} = useSelector(state => state.user);
    if(loading){
        return <h1 className='font-bold text-3xl text-center py-4 my-4'>Loading</h1>
    }
  return (
    <Routes>
        {isLogged ? (
            <>
            <Route path='/home' element={<Home />} />
            <Route path='*' element={<Navigate to='/home' />} />
            </>
        ) : (
            <>
            <Route path='/login' element={<Login />} />
            <Route path='*' element={<Navigate to='/login' />} />
            </>
        )}
    </Routes>
  )
}

export default AppRoutes