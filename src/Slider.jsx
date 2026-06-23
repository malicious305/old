import React, { useState } from 'react'
import {BsChevronCompactLeft,BsChevronCompactRight} from 'react-icons/bs'
import {RxDotFilled} from 'react-icons/rx'
const App = () => {
  const slides = [
    {url: 'https://images.pexels.com/photos/17459549/pexels-photo-17459549.jpeg'},
    {url: 'https://images.pexels.com/photos/12746171/pexels-photo-12746171.jpeg'},
    {url: 'https://images.pexels.com/photos/20717279/pexels-photo-20717279.jpeg'}
  ]
  const [currentIndex,setCurrentIndex] = useState(0);

  const prevSlide = () =>{
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? slides.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  }
  const nextlide = () =>{
    const isLastSlide = currentIndex === slides.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  }
  const goTosSlide = (slideIndex) =>{
    setCurrentIndex(slideIndex);
  }

  return (
    <div className='max-w-[1400px] h-[780px] w-full m-auto py-16 px-4 relative group'>
       <div style={{backgroundImage: `url(${slides[currentIndex].url})`}} className='w-full h-full rounded-2xl bg-center bg-cover duration-500'></div> 
       <div className='hidden group-hover:block absolute top-1/2 left-5 transform -translate-y-1/2 text-2xl rounded-full p-2 bg-black/20 text-white cursor-pointer'>
          <BsChevronCompactLeft onClick={prevSlide} size={25} />
        </div>
      <div className='hidden group-hover:block absolute top-1/2 right-5 transform -translate-y-1/2 text-2xl rounded-full p-2 bg-black/20 text-white cursor-pointer'>
          <BsChevronCompactRight onClick={nextlide} size={25} />
      </div>
      <div className='flex top-4 justify-center py-2'>
          {slides.map((slide,index) =>(
            <div key={index} onClick={() => goTosSlide(index)} className='text-2xl cursor-pointer'>
                  <RxDotFilled />
            </div>
          ))}
      </div>
    </div>
  )
}

export default App