import React from 'react'

const Activities = () => {
  return (
    <div name='activities' className='max-w-[1000px] mx-auto py-12 px-4 grid md:grid-cols-3 gap-8 md:mt-[-50px] lg:mt-[-150px]'>
            {/* item */}
            <div className='border-4 cursor-pointer relative shadow-2xl rounded-xl border-white'>
                <div className='absolute w-full z-10 h-full flex rounded-xl items-center justify-center text-white py-2 text-xl md:text-2xl lg:text-4xl font-bold bg-black/40'>
                    <h1>Resorts</h1>
                </div>
                <img className='object-cover rounded-xl w-full h-full' src="https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg" alt="" />
            </div>
            {/* item */}
            <div className='border-4 z-10 cursor-pointer relative shadow-2xl rounded-xl border-white'>
                <div className='absolute w-full h-full flex rounded-xl items-center justify-center text-white py-2 text-xl md:text-2xl lg:text-4xl font-bold bg-black/40'>
                    <h1>Resorts</h1>
                </div>
                <img className='object-cover rounded-xl w-full h-full' src="https://images.pexels.com/photos/843633/pexels-photo-843633.jpeg" alt="" />
            </div>
            {/* item */}
            <div className='border-4 z-10 cursor-pointer relative shadow-2xl rounded-xl border-white'>
                <div className='absolute w-full h-full flex rounded-xl items-center justify-center text-white py-2 text-xl md:text-2xl lg:text-4xl font-bold bg-black/40'>
                    <h1>Resorts</h1>
                </div>
                <img className='object-cover rounded-xl w-full h-full' src="https://images.pexels.com/photos/73759/sea-ocean-water-light-73759.jpeg" alt="" />
            </div>
    </div>
  )
}

export default Activities