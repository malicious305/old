import React, { useState, useEffect } from 'react'
import { db, auth } from './config'
import { collection, query, where, onSnapshot, addDoc, doc, deleteDoc } from 'firebase/firestore'
import { useNavigate } from 'react-router-dom'
import { useAuthState } from 'react-firebase-hooks/auth'

const Home = () => {
    const [user, loading] = useAuthState(auth)
    const [todos, setTodos] = useState([])
    const [newTodo, setNewTodo] = useState("")
    const navigate = useNavigate()

    const todoCollection = collection(db, 'todos')

    useEffect(() => {
        if (!loading && !user) {
            navigate('/auth')
            return
        }
        if (!user) return

        const q = query(todoCollection, where('userId', '==', user.uid))
        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const todosList = []
            querySnapshot.forEach((doc) => {
                todosList.push({ ...doc.data(), id: doc.id })
            })
            setTodos(todosList)
        })

        return () => unsubscribe()
    }, [user, loading, navigate])

    const addTodo = async (e) => {
        e.preventDefault()
        if (!newTodo.trim()) return

        await addDoc(todoCollection, {
            name: newTodo,
            userId: user.uid
        })
        setNewTodo("")
    }

    const removeTodo = async (todoId) => {
        const specificDoc = doc(db, 'todos', todoId)
        await deleteDoc(specificDoc)
    }

    const signOutUser = async () => {
        await auth.signOut()
        navigate('/auth')
    }

    if (loading) return <p>Loading...</p>
    if (!user) return null

    return (
        <div className='flex flex-col items-center justify-center py-12'>
            <h1>Todo Manager</h1>
            <form className='p-4 flex flex-col border border-gray-500 w-[400px]' onSubmit={addTodo}>
                <input
                    placeholder='Enter todo'
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    className='p-2 border w-full outline-0 my-2 border-gray-500'
                    type="text"
                />
                <button className='p-2 border border-gray-500 cursor-pointer my-2'>Add</button>
                <button
                    type="button"
                    className='p-2 border border-gray-500 cursor-pointer my-2'
                    onClick={signOutUser}
                >
                    Sign out
                </button>
            </form>

            {todos.length === 0 ? (
                <p className='py-4'>No todos yet...</p>
            ) : (
                <ul className='w-[400px]'>
                    {todos.map((todo) => (
                        <li
                            className='w-full my-2 p-2 border border-gray-200 flex items-center justify-between'
                            key={todo.id}
                        >
                            <span>{todo.name}</span>
                            <button onClick={() => removeTodo(todo.id)}>remove</button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default Home
