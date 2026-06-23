import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
const Details = () => {
    const {id} = useParams();
    const [movie , setMovie] = useState(null);
    const key = '54f43c0228d489dc0bfaed832bc68b4f';
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState(null);
    const navigate = useNavigate();
    const fetchSpecific = async() =>{
        setError(null);
        try{
            const response = await axios.get(`https://api.themoviedb.org/3/movie/${id}?api_key=${key}&language=en-US`);
            setMovie(response.data);
        }catch(err){
            setError(err);
        }finally{
            setLoading(false);
        }
    }
    useEffect(() =>{
        fetchSpecific();
    },[id]);
  return (
    <div className='max-w-[1240px] mx-auto px-4'>
        <h1 className='py-4 text-3xl text-center'>Movie Details</h1>
        {error && <h1 className='my-4 text-center'>{error.message}</h1>}
        {loading && <h1 className='my-4 text-center'>Loading...</h1>}
        {
            movie && 
            <div className='grid gap-2 border rounded-md p-4 md:grid-cols-2'>
                    <img className='object-cover mx-auto' src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt="" />
                    <div className="flex h-[500px] flex-col justify-start">
                    <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>
                    <p className="text-gray-700 mb-4">{movie.overview}</p>
                    <p className="mb-2"><strong>Release Date:</strong> {movie.release_date}</p>
                    <p className="mb-2"><strong>Rating:</strong> {movie.vote_average} / 10</p>
                    <p className="mb-2">
                    <strong>Genres:</strong> {movie.genres.map(g => g.name).join(', ')}
                    </p>
                    <button onClick={() => navigate(-1)} className='p-2 border cursor-pointer rounded-md w-[120px] my-4'>Back</button>
                    </div>
            </div>
        }
    </div>
  )
}

export default Details