import React from 'react';
import {useDispatch} from 'react-redux'
import {addItem} from './testSlice.js'
const Products = () => {
  const dispatch = useDispatch();
  const products = [
    { id: 1, name: "Blonde", url:'https://images.pexels.com/photos/3828242/pexels-photo-3828242.jpeg', price: 100 },
    { id: 2, name: "Brunette", url:'https://images.pexels.com/photos/4029987/pexels-photo-4029987.jpeg', price: 80 },
    { id: 3, name: "Black", url:'https://images.pexels.com/photos/17442058/pexels-photo-17442058.jpeg', price: 50 },
  ];

  return (
    <div className='max-w-[1240px] grid gap-4 md:grid-cols-3 mx-auto py-12 px-4'>
      {products.map(product => (
        <div key={product.id} className='rounded-md flex flex-col items-center justify-center p-4 border border-gray-200 shadow-2xl'>
          <img className='object-cover w-full h-[500px]' src={product.url} alt={product.name} />
          <h2 className='text-xl font-bold'>{product.name}</h2>
          <p className='text-gray-700'>{product.price}$</p>
          <button onClick={() => dispatch(addItem(product))} className='mt-2 bg-blue-500 text-white px-4 py-1 rounded'>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default Products;
