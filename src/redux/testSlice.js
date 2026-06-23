import { createSlice } from '@reduxjs/toolkit';

export const shoppingSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
  },
  reducers: {
    addItem: (state, action) => {
      const existing = state.items.find(item => item.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    increaseNumber: (state, action) => {
      const product = state.items.find(item => item.id === action.payload);
      if (product) product.quantity += 1;
    },
    decreaseNumber: (state, action) => {
      const product = state.items.find(item => item.id === action.payload);
      if (product && product.quantity > 1) product.quantity -= 1;
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addItem, removeFromCart, increaseNumber, decreaseNumber, clearCart } = shoppingSlice.actions;
export default shoppingSlice.reducer;
