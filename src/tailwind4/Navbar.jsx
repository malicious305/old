import React, { useState } from 'react'
import {MenuIcon,XIcon} from '@heroicons/react/outline'

const Navbar = () => {
    const [nav,setNav] = useState(false);
    const navChange = () => setNav(!nav);
  return (
    <div className='w-full h-[80px] z-10 bg-gray-200 fixed drop-shadow-lg'>
        <div className='px-2 flex justify-between items-center w-full h-full'>

                {/* left side */}
                <div className='flex items-center'>
                    <h1 className='text-3xl font-medium mr-4 sm:text-4xl'>REACT</h1>
                    <ul className='hidden md:flex'>
                        <li>Home</li>
                        <li>About</li>
                        <li>Support</li>
                        <li>Platforms</li>
                        <li>Pricing</li>
                    </ul>
                </div>

                {/* buttons */}
                <div className='hidden md:flex pr-4'>
                    <button className='border-none bg-transparent text-black mr-4'>Sign in</button>
                    <button className='px-8 py-3'>Sign up</button>
                </div>

                {/* menu */}
                <div onClick={navChange} className='md:hidden'>
                     {nav ? <XIcon className='w-5'/> : <MenuIcon className='w-5' />}
                </div>
        </div>
            {/* mobile menu */}
        <ul className={nav ? 'absolute bg-gray-200 w-full px-8' : 'hidden'}>
                        <li className='border-b-2 border-gray-200 w-full'>Home</li>
                        <li className='border-b-2 border-gray-200 w-full'>About</li>
                        <li className='border-b-2 border-gray-200 w-full'>Support</li>
                        <li className='border-b-2 border-gray-200 w-full'>Platforms</li>
                        <li className='border-b-2 border-gray-200 w-full'>Pricing</li>
                        <div className='flex flex-col my-4'>
                            <button className='bg-transparent text-indigo-600 px-8 py-3 mb-4'>Sign in</button>
                            <button className='px-8 py-3'>Sign up</button>
                        </div>
        </ul>
        
    </div>
  )
}

export default Navbar