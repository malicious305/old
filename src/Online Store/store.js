import {configureStore} from '@reduxjs/toolkit'
import cartReducer from '../Online Store/cartSlice'
export const store = configureStore({
  reducer:{
    cart:cartReducer
  }
})