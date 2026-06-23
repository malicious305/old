import { useEffect } from 'react' 
import {useSelector , useDispatch} from 'react-redux'
import {removeItem,quantityUp , quantityDown , clearCart} from './testSlice'
const Cart = () => {
    const items = useSelector(state => state.cart.cart);
    const dispatch = useDispatch();
    const totalPrice = items.reduce((sum , item) => sum + item.quantity * item.price , 0);
    const totalQuantity = items.reduce((sum , item) => sum + item.quantity , 0);
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(items));
      }, [items]);
  return (
    <div className='my-4 flex flex-col p-4 shadow-2xl max-w-[1000px] mx-auto'>
        <h1 className='py-2 text-xl'>
            Number of items: <span className='font-bold'>{totalQuantity}</span>
        </h1>
        <h1 className='py-2 text-xl'>
            Total cost: <span className='font-bold'>{totalPrice}$</span>
        </h1>
        <button className='border p-2 w-[120px] my-4' onClick={() => dispatch(clearCart())}>Clear cart</button>
        {
            items.length > 0 ? (
                <ul>
                    {items.map(item => <li className='my-2 border rounded-md flex items-center justify-between p-4' key={item.id}>
                        <div>
                        <span className='mr-2'>{item.name}</span>
                        <span>{item.quantity} x {item.price}</span>
                        </div>

                        <div>
                        <button className='border p-2' onClick={() => dispatch(removeItem(item.id))}>remove</button>
                        <button onClick={() => dispatch(quantityUp(item.id))} className='border mx-2 p-2'>+1</button>
                        <button onClick={() => dispatch(quantityDown(item.id))} className='border p-2'>-1</button>
                        </div>
                        
                    </li>)}
                </ul>
            ) : (
                <p>
                    Empty cart
                </p>
            )
        }
    </div>
  )
}

export default Cart