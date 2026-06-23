import React, { useState } from 'react'
import { signInWithPopup , createUserWithEmailAndPassword , signInWithEmailAndPassword } from 'firebase/auth'
import {auth , provider} from './firebase-config'
import { useNavigate } from 'react-router-dom';
const Auth = () => {
    const [email , setEmail] = useState("");
    const [password , setPassword] = useState("");
    const [error,setError] = useState(null);
    const navigate = useNavigate();

    const signUp = async(e) =>{
        e.preventDefault();
        setError(null);
        if(email.trim() && password.trim()){
            try{
            await createUserWithEmailAndPassword(auth , email , password);
            navigate('/home');
            }catch(err){
                setError(err);
            }
        }else{
            setError({message:"Enter valid email and password"});
        }
    }

    const signIn = async() =>{
        setError(null);
        if(email.trim() && password.trim()){
            try{
            await signInWithEmailAndPassword(auth , email , password);
            navigate('/home');
            }catch(err){
                setError(err);
            }
        }else{
            setError({message:"Enter valid email and password"});
        }
    }

    const continueWithGoogle = async() =>{
        setError(null);
        try{
            await signInWithPopup(auth , provider);
            navigate('/home');
        }catch(err){
            setError(err);
        }
    }
  return (
    <div className='flex flex-col items-center justify-center h-screen'>
            <div className='w-[600px] flex flex-col items-center justify-center rounded-md p-4 shadow-2xl'>
            <h1 className='py-4 text-2xl'>Register Form 🧑‍💻</h1>
            <form onSubmit={signUp}>
                    <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Enter email' className='p-2 w-full outline-0 my-2 border border-gray-500' type="email" />
                    <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Enter password' className='p-2 w-full outline-0 my-2 border border-gray-500' type="password" />
                    <button type='submit' className='p-2 my-2 w-full cursor-pointer  bg-blue-600 font-bold'>Sign up</button>
                    <button onClick={signIn} type='button' className='p-2 my-2 w-full cursor-pointer  bg-yellow-600 font-bold'>Sign in</button>
                    <button onClick={continueWithGoogle} type='button' className='p-2 my-2 w-full cursor-pointer  bg-gray-200 font-bold'>Continue with Google</button>
                    {error && <p className='my-2 text-red-700 text-center'>{error.message}</p>}
            </form>
            </div>
    </div>
  )
}

export default Auth