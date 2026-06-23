import {configureStore} from '@reduxjs/toolkit'
import userReducer from '../Login Redux v3/userSlice'
export const store = configureStore({
  reducer:{
    user:userReducer
  }
})