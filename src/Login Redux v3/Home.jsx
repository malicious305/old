import React from 'react'
import {useDispatch , useSelector} from 'react-redux'
import { logout } from './userSlice';
const Home = () => {
    const dispatch = useDispatch();
    const {user} = useSelector(state => state.user);
  return (
    <div className='flex flex-col items-center justify-center mt-[100px]'>
        <h1 className='py-4 font-bold text-xl'>Welcome {user.username}</h1>
        <button onClick={() => dispatch(logout())} className='p-2 border rounded-md'>Logout</button>
    </div>
  )
}

export default Home