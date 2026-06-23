import React from 'react'

const Contact = () => {
  return (
    <div name='contact' className='w-full h-screen bg-[#0a192f] flex justify-center items-center p-4'>
        <form className='flex flex-col max-w-[600px] w-full'>
          <div className='pb-8'>
            <p className='text-4xl inline border-b-4 border-pink-500 text-gray-200'>Contact</p>
            <p className='text-gray-200 py-4'>// Submit the phorm</p>
          </div>
          <input className='p-2 bg-[#ccd6f6]' type="text" placeholder='Name' name='name' />
          <input className='my-4 p-2 bg-[#ccd6f6]' type="email" placeholder='Email' name='email' />
          <textarea className='bg-[#ccd6f6] p-2' placeholder='Message' name="message" rows='10'></textarea>
          <button className='text-white border-2 hover:bg-pink-500 hover:border-pink-500 px-4 py-3 my-8 mx-auto flex items-center'>Button</button>
        </form>
    </div>
  )
}

export default Contact