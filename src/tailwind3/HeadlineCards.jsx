import React from 'react'

const HeadlineCards = () => {
  return (
    <div className='max-w-[1640px] mx-auto p-4 py-12 grid md:grid-cols-3 gap-6'>

        {/* Card */}
        <div className='rounded-xl relative'>
            {/* Overlay */}
            <div className='absolute w-full h-full bg-black/50 rounded-xl text-white'>
            <p className='font-medium text-2xl px-2 pt-4'>Suns out Buns out</p>
            <p className='px-2'>Throgutjh 0/0</p>
            <button className='border-white bg-white text-black mx-2 absolute bottom-4'>Order now</button>
            </div>
            <img className='max-h-[150px] md:max-h-[200px] w-full object-cover rounded-xl' src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg " alt="" />
        </div>

        {/* Card */}
        <div className='rounded-xl relative'>
            {/* Overlay */}
            <div className='absolute w-full h-full bg-black/50 rounded-xl text-white'>
            <p className='font-medium text-2xl px-2 pt-4'>Suns out Buns out</p>
            <p className='px-2'>Throgutjh 0/0</p>
            <button className='border-white bg-white text-black mx-2 absolute bottom-4'>Order now</button>
            </div>
            <img className='max-h-[150px] md:max-h-[200px] w-full object-cover rounded-xl' src="https://images.pexels.com/photos/1640773/pexels-photo-1640773.jpeg " alt="" />
        </div>

        {/* Card */}
        <div className='rounded-xl relative'>
            {/* Overlay */}
            <div className='absolute w-full h-full bg-black/50 rounded-xl text-white'>
            <p className='font-medium text-2xl px-2 pt-4'>Suns out Buns out</p>
            <p className='px-2'>Throgutjh 0/0</p>
            <button className='border-white bg-white text-black mx-2 absolute bottom-4'>Order now</button>
            </div>
            <img className='max-h-[150px] md:max-h-[200px] w-full object-cover rounded-xl' src="https://images.pexels.com/photos/262959/pexels-photo-262959.jpeg " alt="" />
        </div>
    </div>
  )
}

export default HeadlineCards