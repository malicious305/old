import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate,Navigate } from 'react-router-dom';
import {UseUserContext} from './UserContext'
const Login = () => {
    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");
    const [error,setError] = useState(null);
    const navigate = useNavigate();
    const {setUser , isLogged , setIsLogged , loading } = UseUserContext();
    const [loadingRequest, setLoadingRequest] = useState(false); //loading dugme

    const fetchUser = async(username,password) =>{
        setLoadingRequest(true);
        setError(null);
        try{
            const response = await axios.get(`http://localhost:3000/users?username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`);
            const savedUser = response.data[0];
            if(savedUser){
                setUser(savedUser);
                setIsLogged(true);
                navigate('/home');
            }else{
                setError({message:"Wrong credentials"});
                setLoadingRequest(false);
            }
        }catch(err){
            setError(err);
        }
    }
    
    const handleSubmit = (e) =>{
        e.preventDefault();
        if(username.trim() && password.trim()){
            fetchUser(username,password);
            setUsername("");
            setPassword("");
        }else{
            setError({message:"Enter username and password"});
        }
    }
    if (loading) return null;

    if(isLogged){
        return <Navigate to='/home' />
    }
  return (
        <div className='py-16 max-w-[1240px] mx-auto flex flex-col h-screen'>
        <div className='h-full w-full flex flex-col items-center justify-center py-6'>
        <h1 className='font-bold py-6 text-2xl md:text-4xl'>Login Form ⌨️</h1>
        <form className='w-[600px] p-4 border border-gray-400 rounded-xl flex flex-col items-center justify-center' onSubmit={handleSubmit}>
                <input className='p-2 rounded-lg  my-2 border w-full border-gray-400 outline-0' placeholder='Enter username' type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
                <input className='p-2 rounded-lg  my-2 border w-full border-gray-400 outline-0' placeholder='Enter password' type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button disabled={loadingRequest} className='mx-auto w-[140px] border my-4 rounded-lg p-2 cursor-pointer disabled:opacity-50' type='submit'>
                        {loadingRequest ? 'Logging in...' : 'Login'}    
                </button>
        </form>
        {error && <h2 className='my-2 font-bold text-red-600'>{error.message}</h2>}
        </div>
       
    </div>
  )
}

export default Login