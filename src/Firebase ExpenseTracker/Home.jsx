import React, { useEffect, useState } from 'react'
import { db, auth } from './firebase-config'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { getDocs, doc, where, query, addDoc, deleteDoc, collection, serverTimestamp } from 'firebase/firestore'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const [expenses, setExpenses] = useState([])
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const expenseCollection = collection(db, 'expenses')

  //total expenses and amount of expenses
  const totalExpense = expenses.reduce((sum , expense) => sum + expense.amount , 0);
  const numberExpense = expenses.length;

  // get expenses
  const getExpenses = async (userId) => {
    try {
      const filteredExpenses = query(
        expenseCollection,
        where('userId', '==', userId)
      )
      const data = await getDocs(filteredExpenses)
      const expenseList = data.docs.map(doc => ({ ...doc.data(), id: doc.id }))
      setExpenses(expenseList)
    } catch (err) {
      setError(err)
    }
  }
  useEffect(() =>{
        const unsubscribe = onAuthStateChanged(auth , (user) =>{
            if(user){
                getExpenses(user.uid);
                navigate('/home');
            }
            else{
                navigate('/auth');
                setExpenses([]);
            }
        })
        return () => unsubscribe();
  },[navigate]);

 

  // add expenses
  const addExpense = async (e) => {
    e.preventDefault()
    setError(null)

    if (amount !== 0 && description.trim()) {
      try {
        await addDoc(expenseCollection, {
          description: description,
          amount: parseInt(amount),
          dateCreated: serverTimestamp(),
          userId: auth.currentUser.uid
        })
        getExpenses(auth.currentUser.uid);
        setAmount("")
        setDescription("")
      } catch (err) {
        setError(err)
      }
    } else {
      setError({ message: "Enter valid info" })
    }
  }

  // remove expenses
  const removeExpense = async (expenseId) => {
    try {
      const expenseDoc = doc(db, 'expenses', expenseId)
      await deleteDoc(expenseDoc)
      getExpenses(auth.currentUser.uid);
    } catch (err) {
      setError(err)
    }
  }

  const signOutUser = async () => {
    try {
      await signOut(auth)
      navigate('/auth')
    } catch (err) {
      setError(err)
    }
  }

  return (
    <div className='flex flex-col items-center h-screen'>
      <div className='flex flex-col items-center p-6 w-[1200px] shadow-2xl rounded-xl justify-center'>
        <h1 className='py-4 text-4xl'>Expense Tracker 💵</h1>
        {/* number of expenses */}
        <h1 className='py-2 text-xl'>Total Expenses: <span className='font-bold text-green-700'>{totalExpense}$</span></h1>
        <h1 className='py-2 text-xl'>Number of expenses: {numberExpense}</h1>
        {/* forma */}
        <form onSubmit={addExpense} className='flex w-[400px] flex-col items-center justify-center'>
          <input
            className='my-2 p-2 w-full border border-gray-400 outline-0'
            placeholder='Enter description'
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <input
            className='my-2 p-2 w-full border border-gray-400 outline-0'
            placeholder='Enter amount'
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <button className='p-2 my-2 w-full cursor-pointer  bg-gray-200 font-bold' type='submit'>Add</button>
          <button className='p-2 my-2 w-full cursor-pointer  bg-gray-200 font-bold' type='button' onClick={signOutUser}>Sign out</button>
          {error && <p className='text-center text-red-700'>{error.message}</p>}
        </form>
        {/* expenses */}
        <div id='expense-menu' className='flex flex-col items-center justify-center w-[1000px]'>
          {expenses.length > 0 ? (
            <ul>
              {expenses.map(expense => (
                <li className='p-4 border w-[600px] flex justify-between border-gray-500 rounded-md my-2' key={expense.id}>
                  <div className='flex flex-col'>
                    <span className='text-xl py-2'>Description: {expense.description}</span>
                    <span className='text-xl'>Amount: {expense.amount}$</span>
                  </div>
                  <button onClick={() => removeExpense(expense.id)} className='p-2 cursor-pointer ml-4 bg-red-400 text-white rounded font-bold'>
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p>No expenses</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Home
