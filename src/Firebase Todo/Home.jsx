import React, { useEffect, useState } from 'react'
import {db,auth} from './firebase-config'
import { addDoc, collection , where , getDocs, query , deleteDoc , doc } from 'firebase/firestore';
import {signOut} from 'firebase/auth'
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
const Home = () => {
    const [todos,setTodos] = useState([]);
    const [newTodo,setNewTodo] = useState("");
    const navigate = useNavigate();
    const [loading,setLoading] = useState(true);
    const todoCollection = collection(db,'todos');

    const fetchTodos = async(userId) =>{
        try{
            const filteredTodos = query(todoCollection,where('userId', "==", userId));
            const data = await getDocs(filteredTodos);
            const todosList = data.docs.map(doc =>({...doc.data(),id:doc.id}));
            setTodos(todosList);
        }catch(err){
            console.error(err);
        }finally{
            setLoading(false);
        }
    }

    useEffect(() =>{
       const unsubscribe = onAuthStateChanged(auth , (user) =>{
                if(user){
                    fetchTodos(user.uid);
                }else{
                    setTodos([]);
                    navigate('/auth');
                }
       })
       return () => unsubscribe();
    },[navigate]);

    const addTodos = async(e) =>{
        e.preventDefault();
        if(newTodo.trim()){
            await addDoc(todoCollection,{
                name:newTodo,
                userId:auth.currentUser.uid
            })
            setNewTodo("");
            fetchTodos(auth.currentUser.uid);
        }
    }

    const removeTodos = async(todoId) =>{
        const specificDoc = doc(db,'todos',todoId);
        await deleteDoc(specificDoc);
        fetchTodos(auth.currentUser.uid);
    }

    const signOutUser = async() =>{
        try{
            await signOut(auth);
            navigate('/auth');
        }catch(err){
            console.error(err);
        }
    }

  return (
    <div className='flex flex-col items-center justify-center py-12'>
            <h1>Todo Manager</h1>
            <form className='p-4 flex flex-col border border-gray-500 w-[400px]' onSubmit={addTodos}>
                <input placeholder='Enter todo' value={newTodo} onChange={(e) => setNewTodo(e.target.value)} className='p-2 border w-full outline-0 my-2 border-gray-500' type="text" />
                <button className='p-2 border border-gray-500 cursor-pointer my-2'>Add</button>
                <button className='p-2 border border-gray-500 cursor-pointer my-2' onClick={signOutUser}>Sign out</button>
            </form>
            {loading && <h1 className='py-4 text-center'>Loading...</h1>}
            {
                todos &&   (
                    <ul className='w-[400px]'>
                        {todos.map(todo => <li className='w-full my-2 p-2 border border-gray-200 flex items-center justify-between' key={todo.id}>
                            <span>{todo.name}</span>
                            <button onClick={() => removeTodos(todo.id)}>remove</button>
                        </li>)}
                    </ul>
                ) 
            }
    </div>
  )
}

export default Home