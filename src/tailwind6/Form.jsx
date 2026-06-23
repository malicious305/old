import React from 'react'

const Form = () => {
  return (
    <div name='form' className='max-w-[1140px] px-4 py-12 mx-auto grid md:grid-cols-3 gap-6'>
            <div className='flex flex-col w-full'>
                    <p className='py-1'>Destination</p>
                    <select className='border border-gray-200 cursor-pointer outline-0 p-2'>
                        <option value="">LA</option>
                        <option value="">NY</option>
                    </select>
            </div>
            <div className='flex gap-2'>
                    <div className='flex flex-col w-full'>
                        <p className='py-1'>Check in</p>
                        <input className='border border-gray-200 cursor-pointer outline-0 p-2' type="date" />
                    </div>
                    <div className='flex flex-col w-full'>
                        <p className='py-1'>Check out</p>
                        <input className='border border-gray-200 cursor-pointer outline-0 p-2' type="date" />
                    </div>
            </div>
            <div className='flex flex-col w-full'>
                <p className='py-1'>Search</p>
                <button className='px-8 py-2 bg-gradient-to-r from-blue-500 to-purple-400 rounded-xl text-white cursor-pointer'>
                    Rates and Avalibilities
                </button>
            </div>
    </div>
  )
}

export default Form