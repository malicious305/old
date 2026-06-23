import React, { useState } from 'react'
import {auth , provider} from './config'
import { createUserWithEmailAndPassword , signInWithEmailAndPassword , signInWithPopup } from 'firebase/auth'
import { useNavigate } from 'react-router-dom';
import {useDispatch} from 'react-redux' //da bi koristili setuser od redux
import {setUser} from './userSlice' //da bi setovali usera koji je napraviljen/ulogovan
const Auth = () => {
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [error,setError] = useState(null);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const signIn = async() =>{
        if(email.trim() && password.trim()){
          try{
          const userCredential = await signInWithEmailAndPassword(auth , email , password);
          dispatch(setUser(userCredential.user));
          navigate('/home');
          }catch(err){
            setError(err);
          }
        }else{
          setError({message:"Enter valid credentials"});
        }
    }

    const signUp = async() =>{
        if(email.trim() && password.trim()){
          try{
            const userCredential = await createUserWithEmailAndPassword(auth , email , password);
            dispatch(setUser(userCredential.user));
            navigate('/home');
          }catch(err){
            setError(err);
          }
        }else{
          setError({message:"Enter valid credentials"});
        }
    }

    const continueWithGoogle = async() =>{
        try{
          const userCredential = await signInWithPopup(auth , provider);
          dispatch(setUser(userCredential.user));
          navigate('/home');
        }catch(err){
          setError(err);
        }
    }

  return (
    <div className='flex flex-col items-center justify-center my-12'>
          <div className='flex flex-col w-[500px] items-center justify-center p-4 border rounded-md'>
              <h1 className='text-2xl py-4'>Login</h1>
              <div className='flex flex-col items-center justify-center'>
                    <input className='w-full my-2 border outline-0 rounded-md p-2' type="email" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} />
                    <input className='w-full my-2 border outline-0 rounded-md p-2' type="password" placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} />
                    <div className='flex gap-4 my-4'>
                        <button onClick={signIn} className='p-2 border bg-blue-100 rounded-md cursor-pointer'>Sign in</button>
                        <button onClick={signUp} className='p-2 border bg-yellow-100 rounded-md cursor-pointer'>Sign up</button>
                        <button onClick={continueWithGoogle} className='p-2 border bg-purple-100 rounded-md cursor-pointer'>Continue with Google</button>
                    </div>
                    {error && <p className='py-4 font-bold text-red-600'>{error.message}</p>}
              </div>
          </div>
    </div>
  )
}

export default Auth