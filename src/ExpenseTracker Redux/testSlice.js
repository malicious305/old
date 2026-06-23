//expense tracker
import { createSlice } from "@reduxjs/toolkit";
const savedExpenses = localStorage.getItem('expenses');
const parsedExpenses = savedExpenses ? JSON.parse(savedExpenses) : [];
export const expenseSlice = createSlice({
    name:'expense',
    initialState:{
        expenses:parsedExpenses   
    },
    reducers:{
        addExpense:(state,action)=>{
            const newExpense = {
                id:Date.now(),
                description: action.payload.desc,
                amount: parseInt(action.payload.amount),
                date: new Date().toLocaleDateString()
            }
            state.expenses.push(newExpense);
            localStorage.setItem('expenses',JSON.stringify(state.expenses));
        },
        removeExpense:(state,action)=>{
            state.expenses = state.expenses.filter(expense => expense.id !== action.payload);
            localStorage.setItem('expenses', JSON.stringify(state.expenses));
        }
    }
})
export const {addExpense , removeExpense} = expenseSlice.actions;
export default expenseSlice.reducer;