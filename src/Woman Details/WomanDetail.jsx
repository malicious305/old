import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const WomanDetail = () => {
  const { id } = useParams();
  const [woman, setWoman] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    const fetchWoman = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`http://localhost:3000/woman/${id}`);
        setWoman(response.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchWoman();
  }, [id]);

  const getBack = () =>{
        navigate('/');
  }

  if (loading) return <p className='text-center'>Loading...</p>;
  if (error) return <p className='text-center text-red-500'>Error: {error.message}</p>;
  if (!woman) return null;

  return (
    <div className='max-w-[1240px] mx-auto p-4'>
      <h1 className='text-3xl font-bold mb-4'>{woman.firstName} {woman.lastName}</h1>
      <img className='w-full max-h-[500px] object-cover mb-4 rounded' src={woman.image} alt='' />
      <p className='text-lg'>{woman.description}</p>
      <button onClick={getBack} className='border p-2 rounded-md my-4 cursor-pointer'>
        Back
      </button>
    </div>
  );
};

export default WomanDetail;
