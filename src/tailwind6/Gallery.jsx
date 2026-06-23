import React from 'react'

const Gallery = () => {
  return (
    <div name='gallery' className='max-w-[1140px] grid grid-cols-4 grid-rows-2 py-12 my-4 px-4 gap-2 mx-auto'>
            <img className='w-full h-full object-cover opacity-90 cursor-pointer hover:scale-102 duration-200 col-span-4 row-span-4 md:col-span-2 md:row-span-2' src="https://images.pexels.com/photos/2598683/pexels-photo-2598683.jpeg" alt="" />
            <img className='w-full col-span-2 row-span-2 md:col-span-1 md:row-span-1 h-full object-cover opacity-90 cursor-pointer hover:scale-102 duration-200' src="https://images.pexels.com/photos/1724420/pexels-photo-1724420.jpeg" alt="" />
            <img className='w-full col-span-2 row-span-2 md:col-span-1 md:row-span-1 h-full object-cover opacity-90 cursor-pointer hover:scale-102 duration-200' src="https://images.pexels.com/photos/1450360/pexels-photo-1450360.jpeg" alt="" />
            <img className='w-full col-span-2 row-span-2 md:col-span-1 md:row-span-1 h-full object-cover opacity-90 cursor-pointer hover:scale-102 duration-200' src="https://images.pexels.com/photos/4605327/pexels-photo-4605327.jpeg" alt="" />
            <img className='w-full col-span-2 row-span-2 md:col-span-1 md:row-span-1 h-full object-cover opacity-90 cursor-pointer hover:scale-102 duration-200' src="https://images.pexels.com/photos/2476632/pexels-photo-2476632.jpeg" alt="" />
    </div>
  )
}

export default Gallery