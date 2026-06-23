import React, { useEffect } from 'react'
import AppRoutes from './x/AppRoutes'
import { BrowserRouter as Router } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth';
import {auth} from './x/config'
import { logoutUser, setUser } from './x/userSlice';
import { useDispatch } from 'react-redux';
const App = () => {
  const dispatch = useDispatch();
  useEffect(() =>{
    const unsubscribe = onAuthStateChanged(auth , (user) =>{
      if(user){
        dispatch(setUser(user));
      }else{
        dispatch(logoutUser());
      }
    })

    return () => unsubscribe();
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