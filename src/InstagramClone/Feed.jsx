import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { signOut } from 'firebase/auth';
import { auth } from './config';
import { logoutUser } from './userSlice';

const Feed = () => {
  const user = useSelector(state => state.user.user);
  const dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      dispatch(logoutUser());
    } catch(err) {
      console.error(err);
    }
  };

  return (
    <div className='w-full bg-black h-screen flex flex-col items-center text-white font-mono justify-center'>
      <h1 className='text-2xl md:text-3xl lg:text-4xl font-bold'>Welcome {user.displayName}</h1>
      <button onClick={handleLogout} className='mt-4 bg-red-600 p-2 rounded-md'>Logout</button>
    </div>
  );
};

export default Feed;
