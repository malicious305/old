import React, { useEffect, useState } from 'react'
import { HiOutlineArrowSmLeft } from "react-icons/hi";
import { HiOutlineArrowSmRight } from "react-icons/hi";
import { FaDotCircle } from "react-icons/fa";

const App = () => {
  //slider
  //expense tracker
  //firebase
  const pics = [
    {id:1,url:'https://images.pexels.com/photos/8991289/pexels-photo-8991289.jpeg'},
    {id:2,url:'https://images.pexels.com/photos/8991288/pexels-photo-8991288.jpeg'},
    {id:3,url:'https://images.pexels.com/photos/6129366/pexels-photo-6129366.jpeg'},
    {id:4,url:'https://images.pexels.com/photos/7642187/pexels-photo-7642187.jpeg'},
    {id:5,url:'https://images.pexels.com/photos/5762478/pexels-photo-5762478.jpeg'},
  ]
  const [currentIndex , setCurrentIndex] = useState(0)
  const nextImage = () =>{
    setCurrentIndex(prevIndex => prevIndex === pics.length-1 ? 0 : prevIndex + 1)
  }
  const prevImage = () =>{
    setCurrentIndex(prevIndex => prevIndex === 0 ? pics.length - 1 : prevIndex - 1)
  }
  const showImage = (index) =>{
    setCurrentIndex(index)
  }

  useEffect(() =>{
    const handleKey = (e) =>{
      if(e.key === 'ArrowRight'){
        nextImage()
      }
      if(e.key === 'ArrowLeft'){
        prevImage()
      }
    }
    window.addEventListener('keydown',handleKey)
    return () => window.removeEventListener('keydown',handleKey)
  })

  return (
    <div className='relative group mt-6 rounded-md mx-auto w-[600px] h-[800px] flex flex-col items-center justify-center'>
        <div className='w-full rounded-2xl duration-400 h-full bg-center bg-cover' style={{backgroundImage:`url(${pics[currentIndex].url})`}}></div>
        <div className='absolute hidden px-2 w-full h-full group-hover:flex duration-400 items-center justify-between'>
          <button onClick={prevImage} className='p-4 rounded-md bg-black text-white font-mono text-xl cursor-pointer'>
              <HiOutlineArrowSmLeft />
          </button>
          <button onClick={nextImage} className='p-4 rounded-md bg-black text-white font-mono text-xl cursor-pointer'>
              <HiOutlineArrowSmRight />
          </button>
        </div>
        <div className='flex gap-2 py-2 items-center justify-center'>
             {pics.map((pic , index) =>
                <div className='z-20 cursor-pointer' key={index} onClick={() => showImage(index)}>
                  <FaDotCircle size={20}/>
                </div>
            )}
        </div>      
    </div>
  )
}

export default App