import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Auth from './Firebase Snapshot/Auth'
import Home from './Firebase Snapshot/Home'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Navigate to="/auth" />} />
        <Route path='/auth' element={<Auth />} />
        <Route path='/home' element={<Home />} />
      /**
      <Routes>
    <Route path='/' element={<Auth />} />
    <Route 
        path='/home' 
        element={
            <ProtectedRoute>
                <Home />
            </ProtectedRoute>
        } 
    />
</Routes>
       */
      </Routes>
    </Router>

  )
}

export default App
