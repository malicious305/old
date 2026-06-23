import React from 'react'
import Navbar from './tailwind3/Navbar'
import Hero from './tailwind3/Hero'
import HeadlineCards from './tailwind3/HeadlineCards'
import Food from './tailwind3/Food'
import Category from './tailwind3/Category'
const App = () => {
  return (
    <div>
        <Navbar />
        <Hero />
        <HeadlineCards />
        <Food />
        <Category />
    </div>
  )
}

export default App