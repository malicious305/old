import React from 'react'

const Home = () => {
  return (
    <div name='home' className='w-full text-gray-800  h-[90vh]'>
        <div className='absolute max-w-[600px] top-[40%] left-6 sm:top-40 sm:left-10 md:top-50 md:left-20 lg:top-70 lg:left-60'>
                <h1 className='text-2xl sm:text-3xl py-4 font-bold md:text-4xl lg:text-5xl'>Heading</h1>
                <p className='leading-relaxed py-2'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam dicta neque delectus, eius tempora itaque, animi temporibus dignissimos quasi atque nihil porro? Neque labore dolorum aut atque nemo ea ad.
                </p>
        </div>
        

        <img className='w-full h-full object-cover' src="https://images.pexels.com/photos/6910189/pexels-photo-6910189.jpeg" alt="" />
    </div>
  )
}

export default Home