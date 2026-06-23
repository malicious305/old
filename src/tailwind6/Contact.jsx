import React from 'react'

const Contact = () => {
  return (
    <div name='contact' className='mx-auto max-w-[1140px] grid gap-2 md:grid-cols-2 py-12 px-4 my-4 h-[600px]'>
            <img className='w-full h-[200px] md:h-full object-cover' src="https://images.pexels.com/photos/12775378/pexels-photo-12775378.jpeg" alt="" />
            <div className='flex flex-col h-full'>
                    <div className='flex gap-2 mb-4'>
                            <input className='p-2 border outline-0 border-gray-200 cursor-pointer w-full' placeholder='First' type="text" />
                            <input className='p-2 border outline-0 border-gray-200 cursor-pointer w-full' placeholder='Last' type="text" />
                    </div>
                    <div className='flex gap-2 mb-4'>
                            <input className='p-2 border outline-0 border-gray-200 cursor-pointer w-full' placeholder='Email' type="email" />
                            <input className='p-2 border outline-0 border-gray-200 cursor-pointer w-full' placeholder='Phone' type="text" />
                    </div>
                    <input className='p-2 mb-4 border outline-0 border-gray-200 cursor-pointer w-full' placeholder='Adress' type="text" />
                    <textarea  className='p-2 border outline-0 h-full border-gray-200 cursor-pointer w-full' placeholder='Enter text'>

                    </textarea>
                    <button className='p-2 mt-2 w-full bg-gradient-to-r from-blue-500 to-purple-400 rounded-xl cursor-pointer text-white font-bold'>
                        Submit
                    </button>
            </div>
    </div>
  )
}

export default Contact