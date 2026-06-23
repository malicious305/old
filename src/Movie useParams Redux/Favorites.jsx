import React from 'react'
import { useSelector } from 'react-redux'
import Card from './Card';
const Favorites = () => {
    const favorites = useSelector(state => state.favorite.favorites);

  return (
    <div className='max-w-[1240px] mx-auto px-4 py-12'>
            <h1 className='py-4 text-3xl text-center'>Favorite movies</h1>
            {favorites.length > 0 ? (
                <div className='grid gap-4 my-4 md:grid-cols-4'>
                        {favorites.map(favorite =>
                            <Card key={favorite.id} movie={favorite} /> 
                        )}
                </div>
            ) : (
                <p className='my-4 text-center'>No favorites</p>
            )}
    </div>
  )
}

export default Favorites