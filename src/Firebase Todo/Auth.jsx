import React, { useState } from 'react'
import {auth , provider} from './firebase-config'
import { signInWithEmailAndPassword , createUserWithEmailAndPassword , signInWithPopup } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
const Auth = () => {
  const [mail,setMail] = useState("");
  const [password,setPassword] = useState("");
  const navigate = useNavigate();
  const [error,setError] = useState(null);
  //sign in 
  const signIn = async() =>{
    setError(null);
    if(mail.trim() && password.trim()){
      try{
        await signInWithEmailAndPassword(auth , mail , password);
        navigate('/home');
      }catch(err){
        setError(err);      
      }
    }else{
      setError({message:"Enter inputs"});
    }
   
  }

  const signUp = async() =>{
    setError(null);
    if(mail.trim() && password.trim()){
    try{
      await createUserWithEmailAndPassword(auth , mail , password);
      navigate('/home');
    }catch(err){
      setError(err);    
    }
  }else{
    setError({message:"Enter inputs"});
  }
  }

  const signInWithGoogle = async() =>{
    setError(null);
    try{
      await signInWithPopup(auth , provider);
      navigate('/home');
    }catch(err){
      setError(err);    
    }
  }

  return (
    <div className='flex flex-col items-center justify-center'>
        <h1 className='py-4 text-2xl'>Login</h1>
        <div id='forma' className='p-4 w-[400px] rounded-md border border-gray-500'>
            <input value={mail} onChange={(e) => setMail(e.target.value)} placeholder='Email' className='w-full border border-gray-400 p-2 outline-0 my-2' type="email" />
            <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Password' className='w-full border border-gray-400 p-2 outline-0 my-2' type="password" />
            <div className='my-4 flex items-center w-full justify-between gap-4'>
            <button onClick={signIn} className='p-2 border border-gray-400 cursor-pointer'>Sign in</button>
            <button onClick={signUp} className='p-2 border border-gray-400 cursor-pointer'>Sign Up</button>
            <button onClick={signInWithGoogle} className='p-2 border border-gray-400 cursor-pointer'>Sign up with Google</button>
            </div>
            {error && <h1 className='text-center my-2 text-red-700'>{error.message}</h1>}
        </div>
    </div>
  )
}

export default Auth