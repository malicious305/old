import React from 'react'
import { useSelector } from 'react-redux'
import SignUp from './SignUp'
import SignIn from './SignIn'
import Feed from './Feed'
import {Routes , Route,Navigate} from 'react-router-dom'
const AppRoutes = () => {
    const {isLogged , loading} = useSelector(state => state.user);

    if(loading){
      return (
        <div className="w-full h-screen bg-black flex items-center justify-center">
          <h1 className="text-white font-mono text-2xl">Loading...</h1>
        </div>
      )
  }

    if(isLogged){
        return(
        <Routes>
            <Route path='/feed' element={<Feed />} />
            <Route path='*' element={<Navigate to='/feed' />} />
        </Routes>
        )    
}



  return (
    <Routes>
        <Route path='/' element={<SignIn />} />
        <Route path='/signup' element={<SignUp />} />
        <Route path='*' element={<Navigate to='/' />} />
    </Routes>
  )
}

export default AppRoutes