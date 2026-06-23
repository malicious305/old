import React from 'react'
import PostDetail from './zzz/PostDetail'
import Home from './zzz/Home'
import { BrowserRouter as Router , Routes , Route } from 'react-router-dom'
const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/home'element={<Home />} />
          <Route path='/postdetail/:id' element={<PostDetail />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App