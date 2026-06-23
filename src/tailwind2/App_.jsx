import React from 'react'
import Navbar from './tailwind2/Navbar'
import Home from './tailwind2/Home'
import About from './tailwind2/About'
import Skills from './tailwind2/Skills'
import Work from './tailwind2/Work'
import Contact from './tailwind2/Contact'
const App = () => {
  return (
    <div>
      <Navbar />
      <Home />
      <About />
      <Skills />
      <Work />
      <Contact />
    </div>
  )
}

export default App