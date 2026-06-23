import React, { useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './InstagramClone/config';
import { setUser, logoutUser, setLoading } from './InstagramClone/userSlice';
import AppRoutes from './InstagramClone/AppRoutes';

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, user => {
      if(user){
        dispatch(setUser({
          uid: user.uid,
          email: user.email,
          displayName: user.displayName
        }));
      } else {
        dispatch(logoutUser());
      }
      dispatch(setLoading(false)); 
    });

    return () => unsubscribe();
  }, [dispatch]);

  return (
    <Router>
        <AppRoutes />
    </Router>
  );
};

export default App;
