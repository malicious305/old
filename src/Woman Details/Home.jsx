import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [woman, setWoman] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchWoman = async () => {
      setLoading(true);
      try {
        const response = await axios.get('http://localhost:3000/woman');
        setWoman(response.data);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };
    fetchWoman();
  }, []);

  const navigateToWoman = (womanId) => {
    navigate(`/womandetail/${womanId}`);
  };

  return (
    <div className='max-w-[1240px] py-6 mx-auto'>
      <h1 className='py-6 text-center font-bold text-4xl md:text-5xl'>Choose a Woman</h1>
      {loading && <p className='text-center'>Loading...</p>}
      {error && <p className='text-center text-red-500'>{error.message}</p>}
      <div className='grid gap-4 grid-cols-2 md:grid-cols-4 mt-4 px-4'>
        {woman.map(girl => (
          <div
            key={girl.id}
            className='cursor-pointer hover:scale-105 duration-200 shadow-xl rounded'
            onClick={() => navigateToWoman(girl.id)}
          >
            <img
              className='max-h-[200px] h-full w-full object-cover rounded-t'
              src={girl.image}
              alt={`${girl.firstName} ${girl.lastName}`}
            />
            <p className='text-center font-semibold py-2'>
              {girl.firstName} {girl.lastName}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
