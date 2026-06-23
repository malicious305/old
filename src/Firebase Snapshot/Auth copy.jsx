import React, { useState } from 'react';
import { auth } from '../firebase/config.js'; // Proveri da li je putanja tačna (možda je ../firebase/config)
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

const Auth = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    // Funkcija za Login
    const signIn = async () => {
        setError(null);
        if (!email || !password) return setError({ message: "Popuni oba polja!" });
        
        setLoading(true);
        try {
            await signInWithEmailAndPassword(auth, email, password);
            navigate('/home'); // Ako prođe, ide na home
        } catch (err) {
            setError(err); // Firebase greške (npr. pogrešna šifra)
        } finally {
            setLoading(false);
        }
    }

    // Funkcija za Registraciju
    const signUp = async () => {
        setError(null);
        if (!email || !password) return setError({ message: "Popuni oba polja!" });

        setLoading(true);
        try {
            await createUserWithEmailAndPassword(auth, email, password);
            navigate('/home');
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className='bg-black text-white flex flex-col items-center justify-center h-screen w-full font-mono'>
            <h1 className='py-4 text-2xl'>Auth</h1>
            <div className='flex flex-col items-center justify-center w-[400px] p-4 rounded-md border border-white'>
                <input 
                    placeholder='Enter email' 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    type="email" 
                    className='my-2 w-full outline-0 border border-white rounded-md p-2 bg-transparent text-white'
                />
                <input 
                    placeholder='Enter password' 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    type="password" 
                    className='my-2 w-full outline-0 border border-white rounded-md p-2 bg-transparent text-white'
                />
                <button onClick={signIn} className='p-2 my-2 w-full bg-white text-black rounded-md text-xl cursor-pointer hover:bg-gray-300'>
                    Sign In
                </button>
                <button onClick={signUp} className='p-2 my-2 w-full border border-white text-white rounded-md text-xl cursor-pointer hover:bg-white hover:text-black transition-all'>
                    Sign Up
                </button>
            </div>
            {loading && <p className='py-4'>Loading...</p>}
            {error && <p className='py-4 text-red-600 font-bold'>{error.message}</p>}
        </div>
    )
}

export default Auth;