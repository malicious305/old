import React, { useState } from 'react';

const App = () => {
    // API Ključ - za produkciju ovo bi trebalo da bude na backendu
    const key = '9b17b1e95f078083f8c580c3ab079905';

    const [searchQuery, setSearchQuery] = useState("");
    const [weatherInfo, setWeatherInfo] = useState(null); // Inicijalizuj sa null
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchApi = async (name) => {
        setLoading(true);
        setError(null); // Resetuj grešku pre novog poziva
        setWeatherInfo(null); // Resetuj prethodne podatke dok se učitava novo

        try {
            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${name}&appid=${key}&units=metric&lang=sr`); // Dodato &units=metric&lang=sr
            if (!response.ok) {
                // Ako grad ne postoji ili je drugi problem, throw error
                const errorData = await response.json(); // Pokušaj da parsiraš grešku sa API-ja
                throw new Error(errorData.message || "Grad nije pronađen ili je došlo do greške.");
            }
            const weatherObject = await response.json();
            setWeatherInfo(weatherObject);
        } catch (error) {
            setError(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            fetchApi(searchQuery.trim()); // trim() uklanja razmake
            setSearchQuery(''); // Isprazni input polje nakon pretrage
        } else {
            // Nema potrebe za alert(), setError će prikazati poruku u UI
            setError(new Error("Molimo unesite naziv grada.")); // Postavi Error objekat
            setWeatherInfo(null); // Resetuj podatke
        }
    };

    const displayEmoji = (index) => {
        if (!index) return '🌡️'; // Ako nema ID-a, vrati default
        if (index >= 200 && index < 600) return '🌧️'; // Kiša, grmljavina, sitna kiša, sneg (grupirano)
        if (index >= 600 && index < 700) return '❄️'; // Sneg
        if (index >= 700 && index < 800) return '🌫️'; // Atmosferski (magla, izmaglica)
        if (index === 800) return '☀️'; // Vedro
        if (index > 800 && index < 900) return '☁️'; // Oblaci
        return '🌡️'; // Default u slučaju da ID ne odgovara nijednom rasponu
    };

    return (
        <div className='max-w-[1240px] flex flex-col items-center justify-center w-full mx-auto py-16 px-5'>
            <h1 className='text-5xl font-bold mb-8'>Vremenska Prognoza 🌡️</h1> {/* Bolji stil za naslov */}
            <form onSubmit={handleSubmit} className='flex flex-col md:flex-row w-full gap-4 items-center justify-center my-7 px-5'>
                <input
                    type="text"
                    className='
                        rounded-lg border border-gray-300 p-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm
                        w-full md:w-auto flex-grow
                    '
                    placeholder='Unesite naziv grada...'
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button
                    type='submit'
                    className='
                        bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md
                        hover:scale-105 transition-all duration-200 ease-in-out
                    '
                >
                    Pretraži
                </button>
            </form>

            {/* Kontejner za prikaz informacija o vremenu, grešci ili učitavanju */}
            {(loading || error || weatherInfo) && ( // Uslov za prikazivanje: ako se učitava, ima greška, ILI ima podataka
                <div id='card' className='
                    flex flex-col items-center justify-center max-w-[500px] w-full p-6 rounded-lg shadow-xl
                    bg-gradient-to-b from-blue-300 to-orange-500 text-white
                    min-h-[600px] {/* Minimalna visina da se kartica ne smanji previše */}
                '>
                    {loading && <h2 className='text-2xl text-gray-800 font-semibold'>Učitavanje...</h2>}

                    {error && <h2 className='text-xl text-red-800 font-semibold text-center'>{error.message || "Nepoznata greška."}</h2>}

                    {/* Prikaz weatherInfo samo ako zaista postoji i ima ime (kao indikator validnih podataka) */}
                    {weatherInfo && weatherInfo.name && (
                        <>
                            <h2 className='text-4xl font-bold mb-2 py-2'>{weatherInfo.name}</h2>
                            <h2 className='text-6xl font-extrabold mb-4 my-5'>{Math.round(weatherInfo.main?.temp)}°C</h2> {/* Zaokruži temperaturu */}
                            <p className='text-2xl mb-1'>Vlažnost: {weatherInfo.main?.humidity}%</p>
                            <p className='text-2xl mb-4 capitalize'>{weatherInfo.weather[0]?.description}</p>
                            <h2 className='text-7xl'>{displayEmoji(weatherInfo.weather[0]?.id)}</h2>
                        </>
                    )}
                </div>
            )}
        </div>
    );
};

export default App;