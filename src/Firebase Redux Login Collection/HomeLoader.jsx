import React, { useEffect, useState } from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { logoutUser } from '../slices/userSlice'
import { signOut } from 'firebase/auth';
import { auth , db } from '../firebase/config';
import { useNavigate } from 'react-router-dom';
import { addDoc, collection, deleteDoc, doc, getDocs, query, serverTimestamp, where } from 'firebase/firestore';
import Loader from './Loader' // 1. Importuj Loader
const Home = () => {
  const user = useSelector(state => state.user.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [todos,setTodos] = useState([]);
  const [newTodo,setNewTodo] = useState("");
  const [error,setError] = useState(null);
  const [todosLoading, setTodosLoading] = useState(true); // Novo
  const todoCollection = collection(db,'todos');

  const getTodos = async(userId) =>{
        setError(null);
        setTodosLoading(true);
        try{
          const q = query(todoCollection,where('userId','==',userId));
          const data = await getDocs(q);
          const todoList = data.docs.map(doc => ({...doc.data(),id: doc.id}));
          setTodos(todoList);
        }catch(err){
          setError(err)
        }finally{
          setTodosLoading(false);
        }
  }

  useEffect(() =>{
    if(user){
      getTodos(user.uid);
    }else{
      setTodos([]);
      navigate('/');
    }
  },[user]);


  const addNewTodo = async(e) =>{
    e.preventDefault();
    setError(null);
    if(newTodo){
      try{
        await addDoc(todoCollection,{
          title:newTodo,
          dateCreated:serverTimestamp(),
          userId:user.uid
        })
        setNewTodo("");
        getTodos(auth.currentUser.uid);
      }catch(err){
        setError(err)
      }
    }else{
      setError({message:"Enter valid todo"});
    }
  }

  const removeTodo = async(todoId) =>{
    setError(null)
    try{
      const specificDoc = doc(db,'todos',todoId);
      await deleteDoc(specificDoc);
      getTodos(auth.currentUser.uid);
    }catch(err){
      setError(err);
    }
  }

  const handleLogout = async() =>{
      await signOut(auth);
      dispatch(logoutUser());
      navigate('/');
  }

  return (
    <div className='flex flex-col h-screen items-center justify-center w-full text-white bg-black font-mono'>
      <h1 className='py-4 text-2xl'>Todos</h1>
      <form onSubmit={addNewTodo} className='p-4 rounded-md border-white border flex flex-col items-center justify-center'>
          <input value={newTodo} onChange={(e) => setNewTodo(e.target.value)} type="text" className='outline-0 p-2 rounded-sm border border-white w-full my-2' placeholder='Enter todo'/>
          <button type='submit' className='p-2 bg-white text-black my-2 w-full rounded-sm'>Add</button>
          <button type='button' onClick={handleLogout} className='p-2 bg-white text-black my-2 w-full rounded-sm'>Logout</button>
          {error && <p className='py-4 text-red-600'>{error.message}</p>}
      </form>

     {/* 5. IMPLEMENTACIJA LOADERA */}
      <div className='w-[600px] min-h-[100px] flex flex-col items-center'>
        {todosLoading ? (
          <Loader /> 
        ) : (
          todos && todos.length > 0 ? (
            <ul className='flex w-full flex-col items-center justify-center'>
              {todos.map(todo =>
                <li className='my-2 p-4 w-full rounded-md border border-white flex items-center justify-between' key={todo.id}>
                  <div className='flex flex-col'>
                    <h1 className='text-lg'>{todo.title}</h1>
                    <span className='italic text-gray-400 text-xs'>
                      {todo.dateCreated?.toDate().toLocaleString() || "Saving..."}
                    </span>
                  </div>
                  <button className='p-2 bg-white text-black my-2 w-[120px] rounded-sm text-sm' onClick={() => removeTodo(todo.id)}>Remove</button>
                </li>
              )}
            </ul>
          ) : (
            <p className='py-2'>No todos found.</p>
          )
        )}
      </div>
    
    </div>
  )
}

export default Home