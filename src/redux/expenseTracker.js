import {createSlice} from '@reduxjs/toolkit'

export const expenseSlice = createSlice({
    name:"expense", // ovo je expense
    initialState:{
        expenses: [] //ovo je setExpenses
    },
    reducers:{
        addExpense:(state,action) =>{
            state.expenses.push({
                id:Date.now(),
                description:action.payload.description,
                amount:action.payload.amount
            })
        },
        removeExpense:(state,action) =>{
            state.expenses = state.expenses.filter(exp => exp.id !== action.payload);
        }
    }
})
export const {addExpense , removeExpense} = expenseSlice.actions;
export default expenseSlice.reducer;