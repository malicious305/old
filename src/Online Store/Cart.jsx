import React from 'react'
import { useDispatch , useSelector } from 'react-redux'
import { removeItem , quantityIncrement , quantityDecrement , clearCart} from './cartSlice'
const Cart = () => {
    const dispatch = useDispatch();
    const items = useSelector(state => state.cart.items);
    const numberItems = items.reduce((sum , item) => sum + item.quantity , 0);
    const totalPrice = items.reduce((sum , item) => sum + item.quantity * item.price , 0);
  return (
    <div className='max-w-[1240px] flex flex-col items-center justify-center px-4 py-2 mx-auto'>
             <div className='text-center'>
                        <h1 className='text-4xl md:text-5xl font-bold py-4'>Cart</h1>
                        <p className='text-gray-500 py-2 font-bold text-xl'>
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Omnis, provident deleniti officiis architecto nihil eaque enim rerum id quo modi incidunt recusandae. Hic at sapiente perspiciatis illo repudiandae tempore libero!
                        </p>
                </div>
            <div id='cart' className='my-4 p-4 flex flex-col items-center justify-center w-full mt-6'>
                        {items.length > 0 ? (
                            <div className='p-4 w-full flex flex-col items-center justify-center'>
                                <h1 className='py-2 font-bold text-gray-700 text-3xl md:text-4xl'>Total Price: {totalPrice}$</h1>
                                <h1 className='py-2 font-bold text-gray-700 text-3xl md:text-4xl'>Number of items: {numberItems}</h1>
                                <button onClick={() => dispatch(clearCart())} className='py-2 px-8 rounded-md shadow-xl hover:bg-red-700 duration-200 cursor-pointer bg-red-600 my-4 text-lg'>🗑️</button>
                            <ul className='my-4 flex flex-col items-center justify-center p-4   w-full'>
                                    {items.map(item =><li className='w-full hover:scale-102 duration-200 my-2 flex items-center justify-between border rounded-md p-4 border-gray-400 cursor-pointer' key={item.id}>
                                        <div className='flex flex-col px-4'>
                                            <h1 className='py-2 text-2xl font-bold'>Name: {item.name}</h1>
                                            <p className='pt-2 text-gray-400 text-xl'>Price:{item.price}</p>
                                            <p className=' text-gray-400 text-xl'>Quantity:{item.quantity}</p>
                                        </div>
                                        <div className='gap-2 flex px-4'>
                                            <button className='py-2 px-8 rounded-md shadow-xl border border-gray-400 cursor-pointer' onClick={() => dispatch(removeItem(item.id))}>❌</button>
                                            <button className='py-2 px-8 rounded-md shadow-xl border border-gray-400 cursor-pointer' onClick={() => dispatch(quantityIncrement(item.id))}>⬆️</button>
                                            <button className='py-2 px-8 rounded-md shadow-xl border border-gray-400 cursor-pointer' onClick={() => dispatch(quantityDecrement(item.id))}>⬇️</button>
                                        </div>
                                    </li>)}
                            </ul>
                            </div>
                        ) : (
                            <p className='font-bold text-2xl md:text-3xl'>No items</p>
                        )}
            </div>  
    </div>
  )
}

export default Cart