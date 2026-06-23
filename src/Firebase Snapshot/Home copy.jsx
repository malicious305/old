import React, { useEffect, useState } from 'react';
import { db, auth } from '../firebase/config.js';
import { useAuthState } from 'react-firebase-hooks/auth';
import { useNavigate } from 'react-router-dom';
import { 
    addDoc, collection, deleteDoc, doc, 
    onSnapshot, query, serverTimestamp, where 
} from 'firebase/firestore';

const Home = () => {
    // ISPRAVLJENO: Redosled mora biti [user, loading, error]
    const [user, loading, authError] = useAuthState(auth);
    const [todos, setTodos] = useState([]);
    const [newTodo, setNewTodo] = useState("");
    const [localError, setLocalError] = useState(null);
    const navigate = useNavigate();

    const todoCollection = collection(db, 'todos');

    useEffect(() => {
        // 1. Ako Firebase još učitava, ne radi ništa
        if (loading) return;

        // 2. Ako je loading gotov, a nema user-a, begaj na login
        if (!user) {
            navigate('/');
            return;
        }

        // 3. Tek kad imamo usera, pravimo kveri za NJEGOVE todo-e
        const q = query(todoCollection, where('userId', '==', user.uid));
        
        // onSnapshot sluša promene u realnom vremenu
        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const todoList = [];
            querySnapshot.forEach((doc) => {
                todoList.push({ ...doc.data(), id: doc.id });
            });
            setTodos(todoList);
        }, (err) => {
            setLocalError(err);
        });

        // Gasi slušaoca kad se komponenta uništi
        return () => unsubscribe();
    }, [user, loading, navigate]);

    const addTodo = async (e) => {
        e.preventDefault();
        setLocalError(null);
        
        if (newTodo.trim()) {
            try {
                await addDoc(todoCollection, {
                    title: newTodo,
                    createdAt: serverTimestamp(), // Firebase server postavlja vreme
                    userId: user.uid,
                });
                setNewTodo("");
            } catch (err) {
                setLocalError(err);
            }
        } else {
            setLocalError({ message: "Napiši nešto u polje!" });
        }
    };

    const deleteTodo = async (todoId) => {
        setLocalError(null);
        try {
            const specificTodo = doc(db, 'todos', todoId);
            await deleteDoc(specificTodo);
        } catch (err) {
            setLocalError(err);
        }
    };

    // Ako je u toku provera sesije, prikaži loading
    if (loading) return (
        <div className='bg-black text-white h-screen flex items-center justify-center font-mono'>
            <h1>Loading user...</h1>
        </div>
    );

    return (
        <div className='bg-black text-white flex flex-col items-center min-h-screen w-full font-mono p-10'>
            <div className='flex justify-between w-full max-w-[600px] items-center mb-10'>
                <h1 className='text-2xl font-bold underline'>TODOS</h1>
                <button 
                    onClick={() => auth.signOut()} 
                    className='text-xs border border-white p-1 hover:bg-white hover:text-black'
                >
                    LOGOUT
                </button>
            </div>

            <form onSubmit={addTodo} className='w-full max-w-[400px] mb-8'>
                <input 
                    value={newTodo} 
                    onChange={(e) => setNewTodo(e.target.value)} 
                    placeholder='New task...' 
                    type="text" 
                    className='my-2 w-full outline-0 border border-white rounded-md p-2 bg-transparent'
                />
                <button className='p-2 my-2 w-full bg-white text-black rounded-md text-xl font-bold cursor-pointer'>
                    ADD
                </button>
            </form>

            {/* Ispisivanje grešaka */}
            {(authError || localError) && (
                <p className='text-red-500 mb-4'>{authError?.message || localError?.message}</p>
            )}

            {todos.length > 0 ? (
                <ul className='w-full max-w-[600px]'>
                    {todos.map(todo => (
                        <li className='my-4 p-4 flex items-center border border-white justify-between rounded-lg' key={todo.id}>
                            <div className='flex flex-col'>
                                <h2 className='text-xl uppercase'>{todo.title}</h2>
                                <span className='text-gray-500 text-xs mt-1'>
                                    {/* Popravljen prikaz datuma */}
                                    {todo.createdAt ? todo.createdAt.toDate().toLocaleString() : "Saving..."}
                                </span>
                            </div>
                            <button 
                                onClick={() => deleteTodo(todo.id)} 
                                className='p-2 bg-red-900 text-white rounded hover:bg-red-600 transition-colors'
                            >
                                REMOVE
                            </button>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className='text-gray-500'>List is empty.</p>
            )}
        </div>
    )
}

export default Home;