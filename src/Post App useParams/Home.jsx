import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useSearchParams } from 'react-router-dom';

const Home = () => {
  const [posts,setPosts] = useState(null);
  const [error,setError] = useState(null);
  const [loading,setLoading] = useState(true);
  const navigate = useNavigate();

  const [searchParams,setSearchParams] = useSearchParams();
  const postUrl = parseInt(searchParams.get('page')) || 1;
  const queryUrl = searchParams.get('query') || '';
  const [currentPage,setCurrentPage] = useState(postUrl);
  const [searchQuery,setSearchQuery] = useState(queryUrl);

  // 1️⃣ - Jedna funkcija koja radi fetch bilo za normalno listanje, bilo za search
  const fetchPosts = async(page = 1 , query ='') =>{
    setError(null);
    setLoading(true);
    try{
      let url = `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=12`;
      if(query.trim()){
        url += `&title_like=${query}`;
      }
      const res = await axios.get(url);
      setPosts(res.data);
    }catch(err){
      setError(err);
    }finally{
      setLoading(false);
    }
  }

  // 2️⃣ - Kad se promeni currentPage ili searchQuery → menjamo URL i fetchujemo
  useEffect(() =>{
    const params = {};
    if(currentPage > 1) params.page = currentPage;
    if(searchQuery.trim()) params.query = searchQuery;
    setSearchParams(params);

    fetchPosts(currentPage, searchQuery);
  },[currentPage, searchQuery]);

  // 3️⃣ - Submit forme → resetujemo na page=1 i setujemo searchQuery
  const handleSubmit = (e) =>{
    e.preventDefault();
    if(searchQuery.trim()){
      setCurrentPage(1); // kad pretražuješ, vraća te na prvu stranicu
    }
  }

  return (
    <div className='max-w-[1240px] mx-auto py-12 px-4'>
        <h1 className='text-center py-4 text-3xl md:text-4xl font-bold'>POSTS</h1>
        <form onSubmit={handleSubmit} className='my-4 flex gap-2 flex-col sm:flex-row items-center justify-center'>
          <input 
            value={searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)} 
            className='border cursor-pointer border-gray-200 p-2 outline-0 rounded-md focus:border-gray-400 duration-200 w-[250px] md:w-[400px]' 
            placeholder='Search post' 
            type="text" 
          />
          <button className='cursor-pointer hover:border-gray-400 duration-200 w-[110px] p-2 border border-gray-200 rounded-md' type='submit'>
            Search
          </button>
        </form>
        {loading && <h1 className='py-2 my-2 text-xl text-center'>Loading...</h1>}
        {error && <h1 className='py-2 my-2 text-xl text-center'>{error.message}</h1>}
        {posts &&
        <div>
          {/* post grid */}
          <div className='grid my-6 md:grid-cols-4 gap-4'>
              {posts.map(post =>(
                <div 
                  key={post.id}
                  onClick={() => navigate(`/postdetail/${post.id}`)} 
                  className='p-4 cursor-pointer hover:border-gray-600 duration-200 border border-gray-200 rounded-xl font-bold text-2xl flex flex-col items-center justify-center'
                >
                    <h1>{post.title}</h1>
                </div>
              ))}
          </div>

          {/* paginacija */}
          <div className='flex items-center gap-4 justify-center  mx-auto'>
            <button 
              className='border cursor-pointer p-2 border-gray-200 rounded-xl w-[120px]' 
              disabled={currentPage === 1} 
              onClick={() => setCurrentPage(p => Math.max(p - 1 , 1))}
            >
              Prev
            </button>
            <span className='text-2xl'>{currentPage}</span>
            <button 
              disabled={posts.length < 12} 
              className='border cursor-pointer p-2 border-gray-200 rounded-xl w-[120px]' 
              onClick={() => setCurrentPage(p => p + 1)}
            >
              Next
            </button>
            {/* Novo dugme za reset */}
             <button 
              className='border cursor-pointer p-2 border-red-500 text-red-500 rounded-xl w-[140px]' 
              onClick={() => {
                setCurrentPage(1);
                setSearchQuery('');
          }}>
    Reset
  </button>
          </div>
        </div>}
    </div>
  )
}

export default Home
