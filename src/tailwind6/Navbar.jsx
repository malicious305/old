import React, { useState } from 'react'
import { MdMessage } from "react-icons/md";
import { TiSocialTwitter } from "react-icons/ti";
import { TiSocialYoutube } from "react-icons/ti";
import { SlSocialInstagram } from "react-icons/sl";
import { TiSocialFacebookCircular } from "react-icons/ti";
import { CiMenuBurger } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";
import {Link} from 'react-scroll'
const Navbar = () => {
    const [nav,setNav] = useState(false);
    const navChange = () => setNav(!nav);
  return (
   <div className='bg-gray-600 w-full  text-white'>
        <div className='w-full px-6 py-4 flex items-center justify-between'>
        <ul className='hidden md:flex'> 
                <li className='p-2 cursor-pointer'>
                        <Link to='home' smooth={true} duration={500}>Home</Link>
                </li>
                <li className='p-2 cursor-pointer'>
                         <Link to='gallery' smooth={true} duration={500}>Gallery</Link>
                </li>
                <li className='p-2 cursor-pointer'>
                        <Link to='activities' smooth={true} duration={500}>Activities</Link>
                </li>
                <li className='p-2 cursor-pointer'>
                        <Link to='contact' smooth={true} duration={500}>Contact</Link>
                </li>
        </ul>
        <div className='flex gap-2 items-center'>
                <TiSocialTwitter className='w-[60px] cursor-pointer' size={25} />
                <TiSocialYoutube className='w-[60px] cursor-pointer' size={25} />
                <SlSocialInstagram className='w-[60px] cursor-pointer' size={25} />
                <TiSocialFacebookCircular className='w-[60px] cursor-pointer' size={25} />
        </div>
        <div onClick={navChange} className='md:hidden cursor-pointer z-10'>
                {nav ? <IoMdClose size={25} /> : <CiMenuBurger size={25} />}
        </div>
        </div>
        <div className={nav ? "absolute w-full h-screen bg-black/80 top-0 left-0 flex flex-col items-center justify-center text-white ease-in duration-200" : "absolute w-full h-screen bg-black/80 top-0 left-[-100%] flex flex-col items-center justify-center text-white ease-in duration-200"}>
                <ul className='flex flex-col items-center justify-center z-10'>
                <li className='py-4 font-bold text-white text-2xl cursor-pointer'>
                        <Link to='home' onClick={navChange} smooth={true} duration={500}>Home</Link>
                </li>
                <li className='py-4 font-bold text-white text-2xl cursor-pointer'>
                        <Link to='gallery' onClick={navChange} smooth={true} duration={500}>Gallery</Link>
                </li>
                <li className='py-4 font-bold text-white text-2xl cursor-pointer'>
                        <Link to='activities' onClick={navChange} smooth={true} duration={500}>Activities</Link>
                </li>
                <li className='py-4 font-bold text-white text-2xl cursor-pointer'>
                        <Link to='contact' onClick={navChange} smooth={true} duration={500}>Contact</Link>
                </li>
                </ul>
        </div>
   </div>
  )
}

export default Navbar