import React from 'react';
import analytics from './assets/analytics.jpg'; // Proveri da li je putanja ispravna

const App = () => {
  return (
    // Koristi min-h umesto fiksne h za responsivnost.
    // bg-gray-100 je svetlija pozadina, bolja za crni tekst.
    <div className='w-full bg-gray-100 min-h-screen py-16'> {/* Dodao py-16 za vertikalni padding */}
      {/* Centriran sadržaj, koristi standardne Tailwind klase za max-width */}
      <div className='max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center px-4'> {/* Dodao gap i px-4 */}
        {/* Leva kolona - tekstualni sadržaj */}
        <div className='flex flex-col justify-center text-gray-800'> {/* Promenio boju teksta na tamniju */}
          <h1 className='font-bold text-4xl md:text-5xl border-b-4 border-blue-600 pb-2 mb-4 w-fit pr-8'> {/* Povećao veličinu, promenio boju bordera, dodao pr-8 za desni padding, w-fit da se border prilagodi tekstu, pb-2 za donji padding */}
            O Meni
          </h1>
          <p className='mt-4 text-lg leading-relaxed'> {/* Povećao marginu, veličinu teksta, i razmak među redovima */}
            Ovde će ići uvodni tekst o vama. Recimo, opis vaših veština, iskustva i ciljeva.
            Ovo je mesto gde možete da predstavite sebe potencijalnim poslodavcima ili klijentima.
          </p>
          <p className='mt-4 text-lg leading-relaxed'>
            Druga pasus sekcija gde možete dodatno proširiti svoju priču, spomenuti projekte,
            ili istaći strasti koje imate u oblasti programiranja ili dizajna.
          </p>
          <p className='font-semibold text-xl mt-6'>Moje ključne veštine uključuju:</p> {/* Promenio tekst i dodao gornju marginu */}
          
          {/* Sekcija sa veštinama, sa boljim razmakom */}
          <div className='grid grid-cols-2 gap-y-2 mt-4'> {/* Koristim gap-y-2 za vertikalni razmak */}
            <ul className='list-disc list-inside space-y-1'> {/* Koristim list-disc za tačke i space-y za razmak */}
              <li className='text-lg'>HTML</li>
              <li className='text-lg'>CSS (Tailwind CSS)</li>
              <li className='text-lg'>JavaScript (React, Node.js)</li>
            </ul>
            <ul className='list-disc list-inside space-y-1'>
              <li className='text-lg'>Git & GitHub</li>
              <li className='text-lg'>SQL & NoSQL Baze</li>
              <li className='text-lg'>Web Dizajn</li>
            </ul>
          </div>
        </div>

        {/* Desna kolona - slika */}
        <div className='flex justify-center items-center'> {/* Centriraj sliku */}
          {/* Koristi responsivne klase za sliku: max-w-md (fiksna max širina) ili w-full (popuni dostupnu širinu) */}
          <img
            src={analytics}
            alt="Grafici i analitika" // Dodaj alt tekst za pristupačnost
            className='w-full max-w-md h-auto rounded-lg shadow-xl' // w-full i max-w-md za responsivnost, h-auto da zadrži proporcije
          />
        </div>
      </div>
    </div>
  );
}

export default App;