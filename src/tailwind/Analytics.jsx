import React from 'react'
import analytics from '../assets/analytics.jpg'
const Analytics = () => {
    
  return (
    <div className='w-full bg-white py-16 px-4'>
        <div className='max-w-[1240px] mx-auto grid md:grid-cols-2'>
            <img className='w-[500px] mx-auto my-4' src={analytics} alt="analytics" />
            <div className='flex flex-col justify-center'>
                <p className='text-[#00df9a]'>What is Lorem Ipsum?</p>
                <h1 className='md:text-4xl sm:text-3xl text-2xl py-2'>Lorem Ipsum is simply dummy text</h1>
                <p className='py-2'>Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.</p>
                <button className='bg-black text-[#00df9a] w-[200px] rounded-md mx-auto font-medium my-6 py-3 md:mx-0'>Learn more</button>
            </div>
        </div>
    </div>
  )
}

export default Analytics