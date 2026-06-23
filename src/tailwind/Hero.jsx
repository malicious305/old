import React from 'react'
import { ReactTyped } from "react-typed";
const Hero = () => {
  return (
    <div className='text-white'>
        <div className='max-w-[800px] mt-[-96px] w-full h-screen mx-auto text-center flex flex-col justify-center'>
            <p className='text-[#00df9a] p-2'>Growing with some analytics</p>
            <h1 className='md:text-7xl sm:text-6xl text-4xl md:py-6'>Grow with yourself.</h1>
            <div className='flex justify-center items-center'>
                <p className='md:text-5xl sm:text-4xl text-xl py-4'>Fast,flexible styling yourself</p>
                <ReactTyped className='md:text-5xl sm:text-4xl text-xl pl-2 md:pl-4' strings={["smart","fast","strong","agile"]} typeSpeed={120} backSpeed={140} loop/>
            </div>
            <p className='md:text-2xl text-xl text-gray-500'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. </p>
            <button className='bg-[#00df9a] w-[200px] rounded-md font-medium my-6 mx-auto py-3 text-black'>Learn more</button>
        </div>
    </div>
  )
}

export default Hero