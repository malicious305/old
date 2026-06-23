import { configureStore } from "@reduxjs/toolkit";
import userReducer from '../x/userSlice'
export const store = configureStore({
  reducer: {
    user:userReducer
  }
});
