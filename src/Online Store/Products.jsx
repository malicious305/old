import React, { useEffect, useState } from 'react'
import axios from 'axios'
import {addItem} from './cartSlice'
import { useDispatch , useSelector } from 'react-redux'
const Products = () => {
    const [items,setItems] = useState([]);
    const [error,setError] = useState(null);
    const [loading , setLoading] = useState(true);
    const dispatch = useDispatch();

    useEffect(() =>{
       const fetchItems = async() =>{
            setError(null);
            try{
                const response = await axios.get('http://localhost:3000/products');
                setItems(response.data);
            }catch(err){
                setError(err);
            }finally{
                setLoading(false);
            }
       }
       fetchItems();
    },[]);
  return (
    <div className='max-w-[1240px] px-4 py-2 mx-auto flex flex-col items-center justify-center'>
                <div className='text-center'>
                        <h1 className='text-4xl md:text-5xl font-bold py-4'>Lorem Ipsum</h1>
                        <p className='text-gray-500 py-2 font-bold text-xl'>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Omnis, provident deleniti officiis architecto nihil eaque enim rerum id quo modi incidunt recusandae. Hic at sapiente perspiciatis illo repudiandae tempore libero!
                        </p>
                </div>
                {loading && <h1 className='text-2xl text-center'>Loading</h1>}
                {error && <h1 className='text-2xl text-center'>{error.message}</h1>}
                {
                    items.length > 0 ? (
                        <div className='mx-auto w-full py-4 my-4 grid gap-4 md:grid-cols-3'>
                                {items.map(item => 
                                    <div className='rounded-md border border-gray-400 shadow-xl cursor-pointer hover:scale-102 duration-200' key={item.id}>
                                            <img className='object-cover h-[200px] w-full rounded-t-md' src={item.url} alt="" />
                                            <div className='p-4 flex flex-col items-center justify-center'>
                                                <h1 className='text-xl md:text-2xl'>{item.name}</h1>
                                                <p className='font-bold py-2'>{item.price}$</p>
                                                <button onClick={() => dispatch(addItem(item))} className='cursor-pointer bg-gradient-to-r from-blue-200 to-blue-600 rounded-md p-2 my-2 hover:from-blue-300 hover:to-blue-700 duration-400'>Add To Cart</button>
                                            </div>
                                    </div>
                                )}
                        </div>
                    ) : (
                        <p className='py-2 font-bold text-center text-lg'>No items</p>
                    )
                }
    </div>
  )
}

export default Products