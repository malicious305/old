import React from 'react'
import Navbar from './tailwind/Navbar'
import Hero from './tailwind/Hero'
import Analytics from './tailwind/Analytics'
import Newsletter from './tailwind/Newsletter'
import Cards from './tailwind/Cards'
import Footer from './tailwind/Footer'
const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Analytics />
      <Newsletter />
      <Cards />
      <Footer />
    </div>
  )
}

export default App