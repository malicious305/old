import {configureStore} from '@reduxjs/toolkit'
import userReducer from '../Login App Redux 2/userSlice'
export const store = configureStore({
  reducer:{
    user:userReducer
  }
})