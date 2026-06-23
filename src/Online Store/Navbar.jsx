import React from 'react'
import { Link } from 'react-router-dom'
import { CiShoppingCart } from "react-icons/ci";

const Navbar = () => {
  return (
    <nav className='py-4 px-4 max-w-[1240px] flex items-center justify-between mx-auto'>
        <div className='text-xl hover:scale-102 duration-400 font-bold cursor-pointer'>
            <Link to='/products'>Products 👩‍💻</Link>
        </div>
        <Link to='/cart'>
        <button className='flex  cursor-pointer group bg-gradient-to-l py-2 px-8 rounded-xl shadow-xl text-white font-bold from-orange-200 to-orange-500'>
            <CiShoppingCart className='mr-2 group-hover:rotate-360 duration-200' size={25} /> <span>Cart</span>
        </button>
        </Link>
    </nav>
  )
}

export default Navbar