import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './xxx/Home';
import WomanDetail from './xxx/WomanDetail';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/womandetail/:id' element={<WomanDetail />} />
      </Routes>
    </Router>
  );
};

export default App;
