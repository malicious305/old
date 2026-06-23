import React, { useState } from 'react';
import instagramPic from '../assets/instagramPic.png';
import { useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from './config';
import { useDispatch } from 'react-redux';
import { setUser } from './userSlice';

const SignUp = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !username || !password) {
      setError({ message: "Enter credentials" });
      return;
    }

    try {
      const userCredentials = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredentials.user, { displayName: username });
      dispatch(setUser({
        uid: userCredentials.user.uid,
        email: userCredentials.user.email,
        displayName: username
      }));
      navigate('/feed');
    } catch(err) {
      setError(err);
    }
  };

  return (
    <div className='w-full py-12 h-screen bg-black text-white'>
      <div className='max-w-[1240px] grid gap-4 md:grid-cols-2 mx-auto py-12 px-4'>
        <img className='w-full h-full object-cover' src={instagramPic} alt="" />
        <div className='flex flex-col w-[80%] mx-auto items-center'>
          <h1 className='text-2xl md:text-3xl lg:text-4xl font-bold py-8 font-mono'>INSTAGRAM</h1>
          <form onSubmit={handleSubmit} className='w-full'>
            <input placeholder='Enter email' className='w-full outline-0 border border-gray-600 focus:border-blue-200 duration-200 my-2 rounded-sm p-2 text-sm' type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input placeholder='Enter username' className='w-full outline-0 border border-gray-600 focus:border-blue-200 duration-200 my-2 rounded-sm p-2 text-sm' type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
            <input placeholder='Enter password' className='w-full outline-0 border border-gray-600 focus:border-blue-200 duration-200 my-2 rounded-sm p-2 text-sm' type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button className='my-2 bg-blue-600 hover:bg-blue-400 duration-200 w-full p-2 text-white font-bold font-mono rounded-md cursor-pointer'>Sign Up</button>
            {error && <p className='py-2 text-center'>{error.message}</p>}
            <p className='text-center py-2'>
              Have an account? <span className='text-blue-500 cursor-pointer hover:border-b-2 hover:border-blue-500' onClick={() => navigate('/signin')}>Login</span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
