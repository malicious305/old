import React from 'react'
import { BrowserRouter as Router , Routes , Route } from 'react-router-dom'
import Home from './Firebase Todo/Home'
import Auth from './Firebase Todo/Auth'
const App = () => {
  return (
    <div>
      <Router>
        <Routes>
        <Route path='/' element={<Auth />} />
        <Route path='/auth' element={<Auth />} />
        <Route path='/home' element={<Home />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App