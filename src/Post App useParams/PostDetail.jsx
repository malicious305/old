import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'

const PostDetail = () => {
    //https://jsonplaceholder.typicode.com/posts/{id}
    const {id} = useParams();
    const [post,setPost] = useState(null);
    const [error,setError] = useState(null);
    const [loading,setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() =>{
        const fetchPost = async() =>{
            setError(null);
            try{
                const response = await axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`);
                setPost(response.data);
            }catch(err){
                setError(err);
            }finally{
                setLoading(false);
            }
        }
        fetchPost();
    },[id]);

  return (
    <div id='detail' className='max-w-[1240px] mx-auto flex flex-col items-center justify-center py-12 px-4'>
        <h1 className='text-center py-4 text-3xl md:text-4xl font-bold'>POST</h1>
        {loading && <h1 className='py-2 my-2 text-xl text-center'>Loading...</h1>}
        {error && <h1 className='py-2 my-2 text-xl text-center'>{error.message}</h1>}
        {
            post && 
            <div className='border my-8 flex flex-col items-center justify-center border-gray-200 rounded-xl p-4 cursor-pointer'>
                <h1 className='py-4 font-bold text-3xl md:text-4xl'>{post.title}</h1>
                <p className='py-2 leading-relaxed text-lg text-center'>
                    {post.body}
                </p>
                <button onClick={() => navigate(-1)} className='border my-2 p-2 border-gray-200 rounded-xl cursor-pointer w-[140px]'>
                    Back
                </button>
            </div>
        }
    </div>
  )
}

export default PostDetail