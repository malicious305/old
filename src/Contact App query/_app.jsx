import React from 'react'
import ContactList from './xx/ContactList'
import AddContact from './xx/AddContact'
import EditContact from './xx/EditContact'
import {BrowserRouter as Router , Routes , Route} from 'react-router-dom'
const App = () => {
  return (
    <div>
        <Router>
            <Routes>
                <Route path='/' element={<ContactList />} />
                <Route path='/contactlist' element={<ContactList />} />
                <Route path='/addcontact' element={<AddContact />} />
                <Route path='/editcontact/:id' element={<EditContact />} />
            </Routes>
        </Router>
    </div>
  )
}

export default App