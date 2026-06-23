import React from 'react'
import { MdMessage } from "react-icons/md";
import { FaRegClock } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";

const Topbar = () => {
  return (
    <div className='w-full py-4 px-4 flex items-center justify-between'>
        <div className='flex gap-2 items-center justify-center'>
                <MdMessage className='text-blue-700' size={25} />
                <h1 className='font-bold text-xl md:text-2xl'>REACT</h1>
        </div>
        <div className='flex gap-4'>
            <div className='hidden md:flex gap-4'>
            <div className='flex items-center justify-center gap-2'>
                <FaRegClock className='text-blue-700' size={20} />
                <span>9AM - 5PM</span>
            </div>
            <div className='flex items-center justify-center gap-2'>
                <FaPhoneAlt className='text-blue-700' size={20} />
                <span>1-888-817-1234</span>
            </div>
            </div>
            <button className='py-2 px-8 rounded-md bg-gradient-to-r from-blue-700 to-purple-500 text-white cursor-pointer'>
                Get a Free Quote
            </button>
        </div>
    </div>
  )
}

export default Topbar