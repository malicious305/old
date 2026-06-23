import React, { useState } from 'react'

const App = () => {
  // Stanje koje čuva podatke o aktivnoj slici u modalu. Ako je null, modal je zatvoren.
  const [activeImage, setActiveImage] = useState(null);

  // Niz sa podacima o slikama (src i text) da ne dupliraš HTML i da svaka slika ima svoj tekst
  const images = [
    { src: "https://www.w3schools.com/w3images/natureboy.jpg", title: "The Beach. Me. Alone. Beautiful" },
    { src: "https://www.w3schools.com/w3images/boy.jpg", title: "Boy in nature exploring" },
    { src: "https://www.w3schools.com/w3images/girl.jpg", title: "A beautiful portrait of a girl" },
    { src: "https://www.w3schools.com/w3images/girl_mountain.jpg", title: "Looking at the mountains" },
    { src: "https://www.w3schools.com/w3images/man_bench.jpg", title: "Thinking on a bench" },
    { src: "https://www.w3schools.com/w3images/girl_train.jpg", title: "Waiting at the train station" },
    { src: "https://www.w3schools.com/w3images/girl.jpg", title: "Another portrait shot" },
    { src: "https://www.w3schools.com/w3images/natureboy.jpg", title: "Back to the beach" },
    { src: "https://www.w3schools.com/w3images/closegirl.jpg", title: "Close up face portrait" },
  ];

  const openPicture = (src, title) => {
    setActiveImage({ src, title });
  };

  const closePicture = () => {
    setActiveImage(null);
  };

  return (
    <div className='flex flex-col p-4 w-full'>
      
      {/* GRID SA SLIKAMA */}
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 w-full'>
        {images.map((img, index) => (
          <img 
            key={index}
            alt={img.title} 
            className='object-cover w-full h-64 cursor-pointer hover:opacity-80 transition duration-200' 
            src={img.src} 
            onClick={() => openPicture(img.src, img.title)} // Na klik otvaramo modal
          />
        ))}
      </div>

      {/* PAGINACIJA (Tvoj postojeći kod na dnu) */}
      <div className='flex items-center justify-center gap-2 mt-6 text-sm font-semibold'>
        <div className='cursor-pointer p-2 hover:underline'>prev</div>
        <div className='bg-black text-white px-4 py-2 cursor-pointer'>1</div>
        <div className='bg-slate-200 hover:bg-slate-300 px-4 py-2 cursor-pointer'>2</div>
        <div className='bg-slate-200 hover:bg-slate-300 px-4 py-2 cursor-pointer'>3</div>
        <div className='bg-slate-200 hover:bg-slate-300 px-4 py-2 cursor-pointer'>4</div>
        <div className='bg-slate-200 hover:bg-slate-300 px-4 py-2 cursor-pointer'>5</div>
        <div className='cursor-pointer p-2 hover:underline'>next</div>
      </div>

      {/* MODAL (Prikazuje se samo kada activeImage NIJE null) */}
      {activeImage && (
        <div 
          onClick={closePicture} // Klik bilo gde na crnu pozadinu zatvara modal
          className='fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-center p-4 cursor-zoom-out'
        >
          {/* Kontejner za sliku i tekst (stopPropagation sprečava da se modal zatvori ako klikneš baš na sliku ili tekst) */}
          <div 
            onClick={(e) => e.stopPropagation()} 
            className='max-w-4xl max-h-[85vh] flex flex-col items-center cursor-default'
          >
            <img 
              src={activeImage.src} 
              alt={activeImage.title} 
              className='max-w-full max-h-[75vh] object-contain rounded shadow-2xl animate-fade-in'
            />
            {/* Tekst ispod slike */}
            <p className='text-white text-lg md:text-xl font-sans mt-4 text-center tracking-wide px-4'>
              {activeImage.title}
            </p>
          </div>

          {/* Dugme X u uglu za lakše snalaženje (opciono, ali dobro za UX) */}
          <button 
            onClick={closePicture}
            className='absolute top-4 right-4 text-white text-4xl font-light hover:text-gray-300 transition'
          >
            &times;
          </button>
        </div>
      )}

    </div>
  )
}

export default App;