import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <nav className='max-w-[1240px] mx-auto flex items-center justify-center'>
        <Link className='cursor-pointer p-2' to='/home'>Home</Link>
        <Link className='cursor-pointer p-2' to='/favorites'>Favorites</Link>
    </nav>
  )
}

export default Navbar