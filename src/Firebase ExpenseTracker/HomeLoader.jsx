import React, { useEffect, useState } from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase/config";
import Loader from "./Loader";

const Home = () => {
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [error, setError] = useState(null);

  // Loaders po akcijama
  const [loadingExpenses, setLoadingExpenses] = useState(true);
  const [addingExpense, setAddingExpense] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const navigate = useNavigate();
  const expenseCollection = collection(db, "expenses");

  // Fetch expenses
  const getExpenses = async (userId) => {
    setError(null);
    setLoadingExpenses(true);
    try {
      const q = query(expenseCollection, where("userId", "==", userId));
      const data = await getDocs(q);
      const list = data.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
      setExpenses(list);
    } catch (err) {
      setError(err);
    } finally {
      setLoadingExpenses(false);
    }
  };

  // Auth check
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        getExpenses(user.uid);
      } else {
        setExpenses([]);
        navigate("/");
      }
    });

    return () => unsubscribe(); // očisti listener
  }, [navigate]);

  // Add new expense
  const addNewExpense = async (e) => {
    e.preventDefault();
    setError(null);

    const parsedAmount = parseFloat(amount);
    if (!desc.trim() || isNaN(parsedAmount)) {
      return setError({ message: "Enter valid values" });
    }

    setAddingExpense(true);
    try {
      await addDoc(expenseCollection, {
        desc: desc,
        amount: parsedAmount,
        dateCreated: serverTimestamp(),
        userId: auth.currentUser.uid,
      });

      setDesc("");
      setAmount("");
      await getExpenses(auth.currentUser.uid);
    } catch (err) {
      setError(err);
    } finally {
      setAddingExpense(false);
    }
  };

  // Delete expense
  const deleteExpense = async (expenseId) => {
    setError(null);
    setDeletingId(expenseId);
    try {
      await deleteDoc(doc(db, "expenses", expenseId));
      await getExpenses(auth.currentUser.uid);
    } catch (err) {
      setError(err);
    } finally {
      setDeletingId(null);
    }
  };

  // Total stats
  const totalAmount = expenses.reduce((acc, exp) => acc + exp.amount, 0);
  const totalNumber = expenses.length;

  return (
    <div className="flex flex-col min-h-screen items-center justify-start pt-20 w-full text-white bg-black font-mono">
      <h1 className="text-2xl mb-6">Expense Tracker</h1>

      {/* Totals */}
      <div className="bg-white text-black p-4 rounded-md mb-6 w-80 flex flex-col gap-2">
        <h2 className="text-lg">Total money: {totalAmount}$</h2>
        <h2 className="text-lg">Total expense number: {totalNumber}</h2>
      </div>

      {/* Add form */}
      <form
        onSubmit={addNewExpense}
        className="flex flex-col gap-2 w-80 p-4 border border-white rounded-md"
      >
        <input
          type="text"
          placeholder="Enter Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className="outline-0 p-2 rounded-sm border border-white bg-black text-white"
        />
        <input
          type="text"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="outline-0 p-2 rounded-sm border border-white bg-black text-white"
        />
        <button
          type="submit"
          disabled={addingExpense}
          className="p-2 bg-white text-black rounded-sm flex justify-center disabled:opacity-50"
        >
          {addingExpense ? <Loader /> : "Add"}
        </button>
        {error && <p className="text-red-500 text-sm mt-2">{error.message}</p>}
      </form>

      {/* Expenses list */}
      <div className="mt-6 w-80">
        {loadingExpenses && <Loader />}

        {!loadingExpenses && expenses.length === 0 && (
          <p className="text-center">No expenses</p>
        )}

        {!loadingExpenses && expenses.length > 0 && (
          <ul className="flex flex-col gap-2">
            {expenses.map((exp) => (
              <li
                key={exp.id}
                className="flex items-center justify-between border p-3 rounded-md"
              >
                <div className="flex flex-col">
                  <h3 className="font-bold text-lg">{exp.desc}</h3>
                  <p>{exp.amount}$</p>
                  <p className="italic text-gray-400">
                    {exp.dateCreated?.toDate().toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => deleteExpense(exp.id)}
                  disabled={deletingId === exp.id}
                  className="bg-red-500 text-white px-3 py-1 rounded-sm flex justify-center w-24 disabled:opacity-50"
                >
                  {deletingId === exp.id ? <Loader /> : "Delete"}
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
