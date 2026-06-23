import React, { useState } from 'react'
import { signInWithPopup,signInWithEmailAndPassword,createUserWithEmailAndPassword } from 'firebase/auth'
import {auth , provider} from './config'
import { setUser , logoutUser } from './userSlice';
import { useNavigate } from 'react-router-dom';
import {useDispatch} from 'react-redux'
const Auth = () => {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const navigate = useNavigate();
  const [error,setError] = useState(null);
  const dispatch = useDispatch();

  const signIn = async() =>{
      if(email && password){
        setError(null);
        try{
          const userCredentials = await signInWithEmailAndPassword(auth , email , password);
          dispatch(setUser(userCredentials.user));
          navigate('/home');
        }catch(err){
          setError(err);
        }
      }else{
        setError({message:"Enter valid credentials"});
      }
  }

  const signUp = async() =>{
    if(email && password){
      setError(null);
      try{
        const userCredentials = await createUserWithEmailAndPassword(auth , email , password);
        dispatch(setUser(userCredentials.user));
        navigate('/home');
      }catch(err){
        setError(err);
      }
    }else{
      setError({message:"Enter valid credentials"});
    }
  }

  const googleSignUp = async() =>{
    setError(null);
    try{
      const userCredentials = await signInWithPopup(auth , provider);
      dispatch(setUser(userCredentials.user));
      navigate('/home');
    }catch(err){
      setError(err);
    }
  }



  return (
    <div className='flex flex-col my-12 py-12 px-4 items-center justify-center'>
          <div className='w-[500px] flex flex-col items-center justify-center p-4 border'>
                <input placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} type="email" className='p-2 border outline-0 w-full my-2' />
                <input placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} type="password" className='p-2 border outline-0 w-full my-2' />
                <button onClick={signIn} className='p-2 border rounded-md w-full my-2'>Sign in</button>
                <button onClick={signUp} className='p-2 border rounded-md w-full my-2'>Sign up</button>
                <button onClick={googleSignUp} className='p-2 border rounded-md w-full my-2'>Sign up with Google</button>
                {error && <p className='my-2 text-center text-red-600'>{error.message}</p>}
          </div>
    </div>
  )
}

export default Auth