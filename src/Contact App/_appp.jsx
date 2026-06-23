import React from 'react'
import CreateContact from './w/CreateContact'
import Home from './w/Home'
import EditContact from './w/EditContact'
import {BrowserRouter as Router , Routes , Route} from 'react-router-dom'
import Navbar from './w/Navbar'
const App = () => {
  return (
    <div>
        <Router>
          <Navbar />
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/home' element={<Home />} />
                <Route path='/createcontact' element={<CreateContact />} />
                <Route path='/editcontact/:id' element={<EditContact />} />
            </Routes>
        </Router>
    </div>
  )
}

export default App