import { createSlice } from '@reduxjs/toolkit';
const initialCart = localStorage.getItem('cart')
  ? JSON.parse(localStorage.getItem('cart'))
  : [];
export const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    cart: initialCart
  },
  reducers: {
    addItem: (state, action) => {
      const existing = state.cart.find(item => item.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }
    },
    removeItem: (state, action) => {
      state.cart = state.cart.filter(item => item.id !== action.payload);
    },
    quantityUp: (state, action) => {
      const existing = state.cart.find(item => item.id === action.payload);
      if (existing) {
        existing.quantity += 1;
      }
    },
    quantityDown: (state, action) => {
      const existing = state.cart.find(item => item.id === action.payload);
      if (existing && existing.quantity > 1) {
        existing.quantity -= 1;
      } else if (existing && existing.quantity === 1) {
        // opcionalno ukloni item ako quantity padne na 0
        state.cart = state.cart.filter(item => item.id !== action.payload);
      }
    },
    clearCart: (state) => {
      state.cart = [];
    }
  }
});

export const { addItem, removeItem, quantityUp, quantityDown, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
