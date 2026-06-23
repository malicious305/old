import React from 'react'
import {Link} from 'react-router-dom'
import Home from './Home'
import CreateContact from './CreateContact'
const Navbar = () => {
  return (
    <nav>
      <Link className='link' to='/home'>Home</Link>
      <Link className='link' to='/createcontact'>Create Contact</Link>
    </nav>
  )
}

export default Navbar