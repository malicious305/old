import React, { useEffect, useState } from "react";
import {
  collection,
  query,
  where,
  doc,
  deleteDoc,
  addDoc,
  serverTimestamp,
  getDocs,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase/config";
import Loader from "./Loader";

const Home = () => {
  const [newTodo, setNewTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState(null);

  // loaders
  const [loadingTodos, setLoadingTodos] = useState(true);
  const [addingTodo, setAddingTodo] = useState(false);
  const [removingId, setRemovingId] = useState(null);

  const navigate = useNavigate();
  const todoCollection = collection(db, "todos");

  // FETCH TODOS
  const getTodos = async (userId) => {
    setError(null);
    setLoadingTodos(true);
    try {
      const q = query(todoCollection, where("userId", "==", userId));
      const data = await getDocs(q);
      const list = data.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }));
      setTodos(list);
    } catch (err) {
      setError(err);
    } finally {
      setLoadingTodos(false);
    }
  };

  // AUTH CHECK
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        getTodos(user.uid);
      } else {
        navigate("/");
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  // ADD TODO
  const addNewTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) {
      return setError({ message: "Enter valid todo" });
    }

    setAddingTodo(true);
    setError(null);
    try {
      await addDoc(todoCollection, {
        name: newTodo,
        userId: auth.currentUser.uid,
        dateCreated: serverTimestamp(),
      });
      setNewTodo("");
      await getTodos(auth.currentUser.uid);
    } catch (err) {
      setError(err);
    } finally {
      setAddingTodo(false);
    }
  };

  // REMOVE TODO
  const removeTodo = async (todoId) => {
    setRemovingId(todoId);
    setError(null);
    try {
      await deleteDoc(doc(db, "todos", todoId));
      await getTodos(auth.currentUser.uid);
    } catch (err) {
      setError(err);
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <div className="flex flex-col min-h-screen items-center justify-start pt-20 w-full text-white bg-black font-mono">
      <h1 className="text-2xl mb-6">Todos</h1>

      {/* ADD FORM */}
      <form
        onSubmit={addNewTodo}
        className="flex flex-col gap-2 p-4 border border-white rounded-md w-80"
      >
        <input
          type="text"
          placeholder="Enter todo"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          className="outline-0 p-2 rounded-sm border border-white bg-black text-white"
        />

        <button
          type="submit"
          disabled={addingTodo}
          className="p-2 bg-white text-black rounded-sm flex justify-center disabled:opacity-50"
        >
          {addingTodo ? <Loader /> : "Add"}
        </button>

        {error && <p className="text-red-500 text-sm">{error.message}</p>}
      </form>

      {/* TODOS */}
      <div className="mt-6 w-80">
        {loadingTodos && <Loader />}

        {!loadingTodos && todos.length === 0 && (
          <p className="text-center">No todos</p>
        )}

        {!loadingTodos && todos.length > 0 && (
          <ul className="flex flex-col gap-2">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center justify-between border p-3 rounded-md"
              >
                <span>{todo.name}</span>

                <button
                  onClick={() => removeTodo(todo.id)}
                  disabled={removingId === todo.id}
                  className="bg-red-500 text-white px-3 py-1 rounded-sm w-24 flex justify-center disabled:opacity-50"
                >
                  {removingId === todo.id ? <Loader /> : "Remove"}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Home;
