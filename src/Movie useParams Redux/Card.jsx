import React from 'react'
import { addFavorite , removeFavorite } from './favoritesSlice'
import { useDispatch , useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom';
const Card = ({movie}) => {
    const favorites = useSelector(state => state.favorite.favorites);
    const dispatch = useDispatch();
    const isFavorite = favorites.some(favorite => favorite.id === movie.id);
    const navigate = useNavigate();
    const favoriteClick = (e) =>{
        e.stopPropagation();
        if(isFavorite)
            dispatch(removeFavorite(movie.id));
        else
            dispatch(addFavorite(movie));
    }
  return (
    <div onClick={() => navigate(`/details/${movie.id}`)} className='bg-white hover:scale-105 duration-200 cursor-pointer shadow-2xl rounded-2xl'>
            <div className='relative'>
                    <img className='rounded-t-2xl' src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`} alt="" />
                    <div className='absolute top-4 right-4'>
                        <button className='cursor-pointer text-xl' onClick={favoriteClick}>
                            {isFavorite ? '💓' : '🤍'}
                        </button>
                    </div>
            </div>
            <div className='px-4 bg-white text-black flex flex-col items-center justify-center'>
                    <h1 className='py-4 text-xl'>{movie.title}</h1>
                    <p className='py-2'>{movie.release_date.split('-')[0]}</p>
            </div>
    </div>
  )
}

export default Card