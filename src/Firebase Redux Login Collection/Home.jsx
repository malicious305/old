import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { logoutUser } from './userSlice';
import { auth,db } from './config';
import { useNavigate } from 'react-router-dom';
import {addDoc,getDocs,deleteDoc,query,where, collection,doc} from 'firebase/firestore'
const Home = () => {
  //collection - todo
  const user = useSelector(state => state.user.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [todos,setTodos] = useState(null);
  const [newTodo,setNewTodo] = useState("");
  const [error,setError] = useState(null);

  const todosCollection = collection(db,'todos');

  const getTodos = async(userId) =>{
    try{
      const filteredTodos = query(todosCollection,where('userId','==',userId));
      const data = await getDocs(filteredTodos);
      const todosList = data.docs.map(doc =>({...doc.data(),id:doc.id}));
      setTodos(todosList);
    }catch(err){
      setError(err);
    }  
  }

  useEffect(() =>{
    if(user){
      getTodos(user.uid);
    } else {
      setTodos([]);
      navigate('/');
    }
  },[user]);
  


  const logoutBumAss = async() =>{
    await signOut(auth);
    dispatch(logoutUser());
    navigate('/');
  }

  //dodavanje novog todo-a
  const handleSubmit = async(e) =>{
    e.preventDefault();
    if(newTodo){
      setError(null);
      try{
        await addDoc(todosCollection,{
          name:newTodo,
          userId:auth.currentUser.uid
        })
        getTodos(auth.currentUser.uid);
      }catch(err){
        setError(err);
      }
    }else{
      setError({message:"Enter valid todo"});
    }
  }

  const removeTodo = async(todoId) =>{
      try{
        const specificDoc = doc(db,'todos',todoId);
        await deleteDoc(specificDoc);
        getTodos(auth.currentUser.uid);
      }catch(err){
        setError(err);
      }
  }

  return (  
    <div className='h-full flex items-center flex-col justify-center'>
      <h1 className='py-4 text-2xl'>Welcome {user?.email}</h1>
      <button onClick={logoutBumAss} className='p-2 border rounded-md w-[250px] my-2'>Logout</button>
      <form className='border p-4 my-4 w-[500px] flex items-center flex-col justify-center' onSubmit={handleSubmit}>
          <input className='p-2 border outline-0 w-full my-2'  placeholder='Enter todo' type="text" value={newTodo} onChange={(e) => setNewTodo(e.target.value)}/>
          <button className='p-2 border rounded-md w-[250px] my-2'>Add</button>
      </form>
      {error && <p className='py-4 text-center text-red-700'>{error.message}</p>}
      {
        todos && todos.length > 0 ? (
          <ul className='flex flex-col items-center justify-center w-[500px] py-4'>
            {todos.map(todo =><li className='w-full border cursor-pointer flex items-center justify-between p-4' key={todo.id}>
              <span>{todo.name}</span>
              <button className='p-2 border rounded-md  my-2' onClick={() =>removeTodo(todo.id)}>remove</button>
            </li>)}
          </ul>
        ) : (
          <p>No todos</p>
        )
      }
    </div>
  )
}

export default Home