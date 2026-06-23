import React from 'react'
import Single from '../assets/single.png'
import Double from '../assets/double.png'
import Triple from '../assets/triple.png'

const Cards = () => {
  return (
    <div className='w-full py-[10rem] px-4 bg-white'>
        <div className='max-w-[1240px] mx-auto grid md:grid-cols-3 gap-8'>
            <div className='w-full shadow-xl flex flex-col p-4 my-4 rounded-lg hover:scale-105 duration-400'>
                <img className='w-20 mx-auto mt-[-3rem] bg-white' src={Single} alt="" />
                <h2 className='text-2xl text-center py-8'>Single User</h2>
                <p className='text-center text-4xl'>$149</p> 
                <div className='text-center font-medium'>
                    <p className='py-2 border-b mx-8 mt-8 border-b-gray-300'>500GB Storage</p>
                    <p className='py-2 border-b mx-8 border-b-gray-300'>1 granted user</p>
                    <p className='py-2 border-b mx-8 border-b-gray-300'>Send up to 2 GB</p>
                </div>
                <button className='bg-green-400 text-black w-[200px] rounded-md mx-auto font-medium my-6 py-3'>Trial</button>
            </div>
            <div className='w-full shadow-xl bg-gray-100 flex flex-col p-4 md:m-0 my-8 rounded-lg hover:scale-105 duration-400'>
                <img className='w-20 mx-auto mt-[-3rem] bg-transparent' src={Double} alt="" />
                <h2 className='text-2xl text-center py-8'>Single User</h2>
                <p className='text-center text-4xl'>$149</p> 
                <div className='text-center font-medium'>
                    <p className='py-2 border-b mx-8 mt-8 border-b-gray-300'>500GB Storage</p>
                    <p className='py-2 border-b mx-8 border-b-gray-300'>1 granted user</p>
                    <p className='py-2 border-b mx-8 border-b-gray-300'>Send up to 2 GB</p>
                </div>
                <button className='bg-black text-green-500 w-[200px] rounded-md mx-auto font-medium my-6 py-3'>Trial</button>
            </div>
            <div className='w-full shadow-xl flex flex-col p-4 my-4 rounded-lg hover:scale-105 duration-400'>
                <img className='w-20 mx-auto mt-[-3rem] bg-white' src={Triple} alt="" />
                <h2 className='text-2xl text-center py-8'>Single User</h2>
                <p className='text-center text-4xl'>$149</p> 
                <div className='text-center font-medium'>
                    <p className='py-2 border-b mx-8 mt-8 border-b-gray-300'>500GB Storage</p>
                    <p className='py-2 border-b mx-8 border-b-gray-300'>1 granted user</p>
                    <p className='py-2 border-b mx-8 border-b-gray-300'>Send up to 2 GB</p>
                </div>
                <button className='bg-green-400 text-black w-[200px] rounded-md mx-auto font-medium my-6 py-3'>Trial</button>
            </div>
        </div>
    </div>
  )
}

export default Cards