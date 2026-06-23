import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './Card'
import { useSearchParams } from 'react-router-dom';
const Home = () => {
    const key = '54f43c0228d489dc0bfaed832bc68b4f';
    const [movies,setMovies] = useState([]);
    const [error,setError] = useState(null);
    const [loading,setLoading] = useState(true);

    const [searchParams,setSearchParams] = useSearchParams();
    const pageFromUrl = parseInt(searchParams.get('page') || 1);
    const queryFromUrl = searchParams.get('query') || '';

    const [currentPage,setCurrentPage] = useState(pageFromUrl);
    const [searchQuery ,setSearchQuery] = useState(queryFromUrl);

    const fetchMovies = async(page = 1 , query = '') =>{
        setError(null);
        setLoading(true);
        try{
            let response;
            if(query.trim()){
                response = await axios.get(`https://api.themoviedb.org/3/search/movie`, {
                    params: {
                      api_key: key,
                      language: 'en-US',
                      query: query,
                      page: page,
                    },
                  });
            }else{
                response = await axios.get(`https://api.themoviedb.org/3/movie/popular`, {
                    params: {
                      api_key: key,
                      language: 'en-US',
                      page: page,
                    },
                  });
            }
            setMovies(response.data.results);
        }catch(err){
            setError(err);
        }finally{
            setLoading(false);
        }
    }
    useEffect(() =>{
        setSearchParams(
            {
                page: currentPage,
                ...(searchQuery ? {query: searchQuery} : {})
            }
        );
        fetchMovies(currentPage , searchQuery);
    },[currentPage,searchQuery]);
    const handleSubmit = async(e) =>{
        e.preventDefault();
        if(searchQuery.trim()){
            setCurrentPage(1);
        }else{
            setError({message:"Enter valid name"});
        }
    }
  return (
    <div className='max-w-[1240px] mx-auto px-4 py-12'>
            <h1 className='py-4 text-3xl text-center'>Popular movies</h1>
            <form onSubmit={handleSubmit} className='flex gap-4 items-center justify-center'>
                <input type="text" className='w-[300px] outline-0 border rounded-xl border-gray-500 p-2' value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                <button className='p-2 border cursor-pointer rounded-md'>Search</button>
            </form>
            {error && <h1 className='my-4 text-center'>{error.message}</h1>}
            {loading && <h1 className='my-4 text-center'>Loading...</h1>}
            {
                movies.length > 0 ? (
                    <div className='flex flex-col items-center justify-center'>
                        {/* grid */}
                    <div className='grid gap-4 my-4 md:grid-cols-4'>
                            {movies.map(movie =>
                                <Card key={movie.id} movie={movie} />
                            )}
                    </div>
                        {/* paginacija */}
                        <div className='gap-4 flex items-center justify-center my-4'>
                            <button onClick={() => setCurrentPage(p => Math.max(p - 1,1))} className='p-2 bg-black text-white rounded-md cursor-pointer'>Prev</button>
                            <span>{currentPage}</span>
                            <button onClick={() => setCurrentPage(p => Math.min(p + 1 , 10))} className='p-2 bg-black text-white rounded-md cursor-pointer'>Next</button>
                        </div>
                    </div>
                ) : (
                    <p className='my-4 text-center'>No movies</p>
                )
            }
    </div>
  )
}

export default Home