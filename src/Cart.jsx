import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, increaseQuantity, decreaseQuantity, clearCart } from "./redux/cartSlice";

export default function Cart() {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="mt-8 p-4 border rounded">
      <h2 className="text-2xl font-bold mb-4">Korpa</h2>
      {cartItems.length === 0 ? (
        <p className="text-gray-500">Korpa je prazna</p>
      ) : (
        <>
          <ul>
            {cartItems.map(item => (
              <li key={item.id} className="flex justify-between items-center border-b py-2">
                <div>
                  {item.name} - {item.price}$ x {item.quantity}
                </div>
                <div className="flex gap-2">
                  <button className="bg-gray-300 px-2" onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
                  <button className="bg-gray-300 px-2" onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
                  <button className="bg-red-500 text-white px-2" onClick={() => dispatch(removeFromCart(item.id))}>Obriši</button>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 font-bold">Ukupno: {total}$</p>
          <button className="mt-2 bg-red-500 text-white px-3 py-1 rounded" onClick={() => dispatch(clearCart())}>
            Isprazni korpu
          </button>
        </>
      )}
    </div>
  );
}
