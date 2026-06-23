import React, { useEffect, useState } from 'react'
import {addExpense , removeExpense} from './x/testSlice'
import {useSelector , useDispatch} from 'react-redux'
const App = () => {
  const [desc , setDesc] = useState("");
  const [amount , setAmount] = useState("");
  const expenses = useSelector(state => state.expense.expenses);
  const dispatch = useDispatch();
  const [error,setError] = useState(null);
  const handleSubmit = (e) =>{
    e.preventDefault();
    if(amount.trim() && desc.trim()){
        dispatch(addExpense({amount , desc}));
        setAmount("");
        setDesc("");
    }else{
      setError({message:"Enter valid inputs"});
    }
  }
 
  return (
    <div className='my-12 py-12 flex flex-col items-center justify-center'>
      <h1 className='text-2xl'>Expense Tracker 🤑</h1>
      <form onSubmit={handleSubmit} className='border flex flex-col items-center justify-center p-4 rounded-md shadow-2xl border-gray-400 my-6 w-[450px]'>
          <input placeholder='Enter amount' className='p-2 border my-2 border-gray-500 rounded-md outline-0 w-full' value={amount} type="text" onChange={(e) => setAmount(e.target.value)} />
          <input placeholder='Enter description' className='p-2 border my-2 border-gray-500 rounded-md outline-0 w-full' value={desc} type="text" onChange={(e) => setDesc(e.target.value)} />
          <button className='my-4 py-2 px-8 cursor-pointer border rounded-md'>Add</button>
          {error && <p className='my-2 text-red-700 font-bold text-center'>{error.message}</p>}
      </form>
      {
        expenses.length > 0 ? (
          <ul className='text-center my-4 w-[600px]'>
            {expenses.map(expense => <li className='border rounded-md my-4 p-4 flex w-full items-center justify-between' key={expense.id}>
              <span className='font-bold text-xl'>{expense.description} - {expense.amount}$ / {expense.date}</span>
              <button className='my-4 py-2 px-8 cursor-pointer border rounded-md' onClick={() => dispatch(removeExpense(expense.id))}>✖️</button>
            </li>)}
          </ul>
        ) : (
          <p className='text-center my-4 font-bold text-lg'></p>
        )
      }
    </div>
  )
}

export default App