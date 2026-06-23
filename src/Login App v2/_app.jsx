import React from 'react'
import AppRoutes from './yy/AppRoutes'
import { UserProvider } from './yy/UserContext'
import {BrowserRouter as Router , Routes , Route} from 'react-router-dom'
const App = () => {
  return (
    <div>
      <Router>
        <UserProvider>
          <AppRoutes />
        </UserProvider>
      </Router>
    </div>
  )
}

export default App