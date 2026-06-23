import React from 'react';
import { Navigate, Routes, Route } from 'react-router-dom';
import { UseUserContext } from './UserContext';
import Home from './Home';
import Login from './Login';

const AppRoutes = () => {
  const { isLogged, loading } = UseUserContext();

  // Dok traje učitavanje iz localStorage, ne renderuj ništa
  if (loading) return <div>Loading...</div>;

  return (
    <Routes>
      {/* Ako je korisnik ulogovan, pusti ga na Home */}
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
