import React, { useEffect } from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import AppRoutes from './x/AppRoutes'
import { useDispatch } from 'react-redux'
import { onAuthStateChanged } from 'firebase/auth'
import {auth} from './x/config'
import {setUser , logoutUser} from './x/userSlice'
const App = () => {
  const dispatch = useDispatch();
  useEffect(() =>{
    const unsubscribe = onAuthStateChanged(auth , (user) =>{
        if(user){
          dispatch(setUser(user));
        }else{
          dispatch(logoutUser());
        }
    });

    return unsubscribe;
  },[dispatch]);
  return (
    <Router>
      <AppRoutes />
    </Router>
  )
}

export default App