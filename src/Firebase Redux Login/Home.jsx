import React from 'react'
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "./userSlice";
import { auth } from "./config";
import { signOut } from "firebase/auth";
const Home = () => {
  const user = useSelector(state => state.user.user);
  const dispatch = useDispatch();

  const handleLogout = async() =>{
        await signOut(auth);
        dispatch(logoutUser());
        navigate("/auth");
  }


  return (
    <div className='w-full h-full flex items-center justify-center flex-col'>
          <h1 className='text-2xl'>Welcome {user?.email || "Guest"}</h1>
          <button className='p-2 border rounded-md cursor-pointer my-4' onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Home