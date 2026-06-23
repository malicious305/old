import React from 'react'
import {HiArrowNarrowRight} from 'react-icons/hi'
const Home = () => {
  return (
    <div name='home' className='bg-[#0a192f] w-full h-screen'>
      {/* Container */}
      <div className='max-w-[1000px] mx-auto px-8 flex flex-col justify-center h-full'>
          <p className='text-pink-600'>Hi my name is</p>
          <h1 className='text-4xl sm:text-7xl text-[#ccd6f6]'>Ilia Topuria</h1>
          <h2 className='text-4xl sm:text-7xl text-[#8892b0]'>I am a profesionam mixed mortil arts</h2>
          <p className='text-[#8892b0] py-4 max-w-[700px]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores nobis, soluta, officiis quibusdam amet voluptatum reiciendis quam sint suscipit quidem voluptas ipsa accusantium doloremque distinctio autem temporibus fugiat maxime tempora.</p>
          <div>
            <button className='text-white group border-2 px-6 py-3 my-2 flex items-center hover:bg-pink-600 hover:border-pink-600'> Button
              <span className='group-hover:rotate-90 duration-200'>
              <HiArrowNarrowRight className='ml-2'/>
              </span>
            </button>
          </div>
      </div>
    </div>
  )
}

export default Home