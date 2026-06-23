//https://api.openweathermap.org/data/2.5/weather?q={CITY_NAME}&appid={API_KEY}

import React, { useState } from 'react'
import axios from 'axios'
const App = () => {
    const key = '9b17b1e95f078083f8c580c3ab079905';
    const [searchQuery,setSearchQuery] = useState("");
    const [loading,setLoading] = useState(false);
    const [error,setError] = useState(null);
    const [weather,setWeather] = useState(null);

    const fetchWeather = async(name) =>{
        setLoading(true);
        setError(null);
        try{
            const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${name}&appid=${key}&units=metric`);
            setWeather(response.data);
        }catch(err){
            setError(err);
        }finally{
            setLoading(false);
        }
    }

    const handleSubmit = (e) =>{
        e.preventDefault();
        if(searchQuery.trim()){
            fetchWeather(searchQuery);
        }else{
            setError({message:"Enter city name"});
        }
    }

    const checkEmoji = (emojiId) =>{
        if(emojiId >= 200 && emojiId < 300)
            return '🌧️';
        if(emojiId >= 300 && emojiId < 500)
            return '🌥️';
        if(emojiId >= 500 && emojiId < 600)
            return '🌥️';
        if(emojiId >= 600 && emojiId < 700)
            return '🌨️';
        if(emojiId >= 700 && emojiId < 800)
            return '🌥️';
        if(emojiId === 800)
            return '☀️';
        if(emojiId > 800)
            return '☁️';
        else
            return '☀️';
    }

  return (
    <div className='py-12 my-12 max-w-[1240px] mx-auto flex flex-col items-center justify-center'>
            <h1 className='py-4 font-bold text-3xl md:text-4xl text-center'>Weather App ☀️</h1>
            <form onSubmit={handleSubmit} className='my-6 w-full mx-auto flex flex-col sm:flex-row items-center justify-center gap-4'>
                    <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className='border outline-0 p-4 rounded-lg w-[250px] sm:w-[300px] md:w-[400px]' placeholder='Enter city' type="text" />
                    <button className='p-4 rounded-lg font-bold bg-sky-400 hover:bg-sky-500 duration-200 cursor-pointer' type='submit'>Search</button>
            </form>
            {(weather || error || loading) && 
            <div className='relative w-[500px] h-[500px] my-6'>
                
                <div className='absolute w-full h-full bg-gray-900/60 text-white flex flex-col justify-center items-center shadow-xl rounded-xl'>
                   {loading && <h2 className='font-bold text-2xl text-center'>Loading</h2>}
                   {error && <h2 className='font-bold text-2xl text-center'>{error.message}</h2>}
                   {weather && 
                   <>
                    <h2 className='font-bold text-2xl md:text-3xl py-4'>{weather.name}</h2>
                    <h1 className='font-bold text-4xl md:text-5xl py-6'>{weather.main?.temp}°C</h1>
                    <h2 className='font-bold text-2xl md:text-3xl italic py-4'>{weather.main?.humidity}%</h2>
                    <h3 className='font-bold text-2xl md:text-3xl italic py-4 text-gray-300'>{weather.weather[0]?.description}</h3>
                    <h1 className='text-4xl md:text-5xl py-4'>{checkEmoji(weather.weather[0]?.id)}</h1>
                   </>}
                </div>

                <img className='object-cover rounded-xl w-[500px] h-[500px]' src="https://images.pexels.com/photos/1227513/pexels-photo-1227513.jpeg" alt="" />
                
            </div>}
    </div>
  )
}

export default App