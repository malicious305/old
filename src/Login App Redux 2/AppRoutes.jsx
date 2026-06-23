import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Login from "./Login"; // unutar istog foldera Login App Redux 2
import Home from "./Home";   // unutar istog foldera Login App Redux 2

const AppRoutes = () => {
  const { isLogged, loading } = useSelector((state) => state.user);

  if (loading) return <div>Loading...</div>;

  return (
    <Routes>
      {isLogged ? (
        <>
          <Route path="/home" element={<Home />} />
          <Route path="*" element={<Navigate to="/home" />} />
        </>
      ) : (
        <>
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </>
      )}
    </Routes>
  );
};

export default AppRoutes;
