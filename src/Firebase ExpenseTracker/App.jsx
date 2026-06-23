import React from 'react'
import Auth from './Firebase ExpenseTracker/Auth'
import Home from './Firebase ExpenseTracker/Home'
import {BrowserRouter as Router , Routes , Route} from 'react-router-dom'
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