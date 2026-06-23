import React, { useState } from 'react'
import axios from 'axios'
import {useSelector , useDispatch} from 'react-redux'
import {fetchUser} from './userSlice'
import { Navigate } from 'react-router-dom'
const Login = () => {
    const [username , setUsername] = useState("");
    const [password , setPassword] = useState("");
    const {isLogged , error , loading} = useSelector(state => state.user);
    const dispatch = useDispatch();
    const handleSubmit = (e) =>{
        e.preventDefault();
        if(username.trim() && password.trim()){
            dispatch(fetchUser({username , password}));
            setUsername("");
            setPassword("");
        }else{
            alert("Enter inputs");
        }
    }
    if(loading){
        return null;
    }
    if(isLogged){
       return <Navigate to='/home' />
    }
  return (
    <div className='mt-[100px] flex flex-col items-center justify-center'>
            <form className='flex w-[650px] flex-col items-center justify-center p-4 shadow-2xl rounded-md' onSubmit={handleSubmit}>
                    <h1>Login Form 👩‍💻</h1>
                    <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder='Enter username' className='p-2 border border-gray-400 outline-0 w-full my-2' type="text" />
                    <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Enter password' className='p-2 border border-gray-400 outline-0 w-full my-2' type="password" />
                    <button className='p-2 border rounded-md my-4'>Login</button>
                    {error && <p className='my-2 py-2 font-bold text-red-600'>{error}</p>}
            </form>
    </div>
  )
}

export default Login