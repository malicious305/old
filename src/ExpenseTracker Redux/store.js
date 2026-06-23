import {configureStore} from '@reduxjs/toolkit'
import expenseReducer from '../x/testSlice'
export const store = configureStore({
  reducer:{
    expense:expenseReducer
  }
})