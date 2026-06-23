import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { loginUser } from "./userSlice"; // isto folder Login App Redux 2
import { Navigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const { isLogged, loading, error } = useSelector((state) => state.user);

  if (isLogged) return <Navigate to="/home" />;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim() && password.trim()) {
      dispatch(loginUser({ username, password }));
    }
  };

  return (
    <div className="py-16 max-w-[1240px] mx-auto flex flex-col h-screen">
      <div className="h-full w-full flex flex-col items-center justify-center py-6">
        <h1 className="font-bold py-6 text-2xl md:text-4xl">Login Form ⌨️</h1>
        <form
          className="w-[600px] p-4 border border-gray-400 rounded-xl flex flex-col items-center justify-center"
          onSubmit={handleSubmit}
        >
          <input
            className="p-2 rounded-lg my-2 border w-full border-gray-400 outline-0"
            placeholder="Enter username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            className="p-2 rounded-lg my-2 border w-full border-gray-400 outline-0"
            placeholder="Enter password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            disabled={loading}
            className="mx-auto w-[140px] border my-4 rounded-lg p-2 cursor-pointer disabled:opacity-50"
            type="submit"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        {error && <h2 className="my-2 font-bold text-red-600">{error}</h2>}
      </div>
    </div>
  );
};

export default Login;
