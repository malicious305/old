import React from 'react'
import { UseUserContext } from './UserContext'
const Home = () => {
    const {logout,user} = UseUserContext();
  return (
    <div className='w-full py-4'>
        <div className='max-w-[1640px] flex items-center justify-center flex-col mx-auto px-4'>
                <div className='text-center'>
                    <h1 className='text-4xl py-8 pb-4 md:text-5xl font-bold'>Welcome {user.username}</h1>
                    <p className='text-lg py-2'>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
                    <button onClick={logout} className='mx-auto w-[140px] border my-4 rounded-lg p-2 cursor-pointer'>Logout</button>
                </div>
                <div className='flex py-12 my-4 flex-col md:flex-row gap-6 box-border'>
                        {/* left div */}
                        <div className='flex flex-col gap-6'>
                            {/* item */}
                            <div className='shadow-2xl'>
                                <img className='object-fit max-h-[400px] w-full' src="https://images.pexels.com/photos/10671630/pexels-photo-10671630.jpeg" alt="" />
                                {/* text padding */}
                                <div className='p-4 bg-white'>
                                <h1 className='py-2 text-2xl font-bold'>TITLE HEADING</h1>
                                <p className='text-xl py-4'>
                                Title description, <span className='text-gray-500'>April 7, 2014</span>
                                </p>
                                <p className='py-4 leading-relaxed text-lg'>
                                Mauris neque quam, fermentum ut nisl vitae, convallis maximus nisl. Sed mattis nunc id lorem euismod placerat. Vivamus porttitor magna enim, ac accumsan tortor cursus at. Phasellus sed ultricies mi non congue ullam corper. Praesent tincidunt sed tellus ut rutrum. Sed vitae justo condimentum, porta lectus vitae, ultricies congue gravida diam non fringilla.
                                </p>
                                <div className='w-full flex items-center justify-between py-4'>
                                    <button className='px-6 font-bold py-2 border rounded-md bg-white cursor-pointer'>READ MORE 👉</button>
                                    <p className='font-bold text-lg'>
                                        Comments <span className='bg-black p-2 text-white rounded-sm'>0</span>
                                    </p>
                                </div>
                                </div>
                            </div>

                            {/* item */}
                            <div className='shadow-2xl'>
                                <img className='object-fit max-h-[400px] w-full' src="https://images.pexels.com/photos/3769163/pexels-photo-3769163.jpeg" alt="" />
                                {/* text padding */}
                                <div className='p-4 bg-white'>
                                <h1 className='py-2 text-2xl font-bold'>TITLE HEADING</h1>
                                <p className='text-xl py-4'>
                                Title description, <span className='text-gray-500'>April 7, 2014</span>
                                </p>
                                <p className='py-4 leading-relaxed text-lg'>
                                Mauris neque quam, fermentum ut nisl vitae, convallis maximus nisl. Sed mattis nunc id lorem euismod placerat. Vivamus porttitor magna enim, ac accumsan tortor cursus at. Phasellus sed ultricies mi non congue ullam corper. Praesent tincidunt sed tellus ut rutrum. Sed vitae justo condimentum, porta lectus vitae, ultricies congue gravida diam non fringilla.
                                </p>
                                <div className='w-full flex items-center justify-between py-4'>
                                    <button className='px-6 font-bold py-2 border rounded-md bg-white cursor-pointer'>READ MORE 👉</button>
                                    <p className='font-bold text-lg'>
                                        Comments <span className='bg-black p-2 text-white rounded-sm'>0</span>
                                    </p>
                                </div>
                                </div>
                            </div>
                        </div>

                        {/* right div */}
                        <div className='flex flex-col gap-6'>

                            {/* item */}
                            <div className='shadow-2xl'>
                                <img className='max-h-[250px] w-full' src="https://images.pexels.com/photos/12810667/pexels-photo-12810667.jpeg" alt="" />
                                <div className='p-4 bg-white'>
                                    <h1 className='font-bold py-2 text-2xl'>My name</h1>
                                    <p className='leading-relaxed'>
                                    Just me, myself and I, exploring the universe of uknownment. I have a heart of love and a interest of lorem ipsum and mauris neque quam blog. I want to share my world with you.
                                    </p>
                                </div>
                            </div>
                            
                            {/* item */}
                            <div className='shadow-2xl'>
                                <div className='w-full bg-gray-100'>
                                    <h1 className='p-4 text-2xl md:text-3xl'>Popular posts</h1>
                                </div>
                                {/* iamge collection */}
                                <div className='flex flex-col bg-white'>

                                        {/* collage item */}
                                        <div className='flex border-b border-gray-200 p-4 gap-4 hover:bg-gray-200 duration-200 cursor-pointer'>
                                                <img className='object-fit w-[80px] max-h-[80px]' src="https://images.pexels.com/photos/31028455/pexels-photo-31028455.jpeg" alt="" />
                                                {/* right collage */}
                                                <div className='flex flex-col justfiy-center p-2'>
                                                    <h1 className='text-xl font-bold'>Pornstar</h1>
                                                    <p>
                                                    Lorem ipsum dipsum
                                                    </p>
                                                </div>
                                        </div>

                                        {/* collage item */}
                                        <div className='flex border-b border-gray-200 p-4 gap-4 hover:bg-gray-200 duration-200 cursor-pointer'>
                                                <img className='object-fit w-[80px] max-h-[80px]' src="https://images.pexels.com/photos/3772505/pexels-photo-3772505.jpeg" alt="" />
                                                {/* right collage */}
                                                <div className='flex flex-col justfiy-center p-2'>
                                                    <h1 className='text-xl font-bold'>Pornstar</h1>
                                                    <p>
                                                    Lorem ipsum dipsum
                                                    </p>
                                                </div>
                                        </div>

                                        {/* collage item */}
                                        <div className='flex border-b border-gray-200 p-4 gap-4 hover:bg-gray-200 duration-200 cursor-pointer'>
                                                <img className='object-fit w-[80px] max-h-[80px]' src="https://images.pexels.com/photos/3785728/pexels-photo-3785728.jpeg" alt="" />
                                                {/* right collage */}
                                                <div className='flex flex-col justfiy-center p-2'>
                                                    <h1 className='text-xl font-bold'>Pornstar</h1>
                                                    <p>
                                                    Lorem ipsum dipsum
                                                    </p>
                                                </div>
                                        </div>

                                        {/* collage item */}
                                        <div className='flex border-b border-gray-200 p-4 gap-4 hover:bg-gray-200 duration-200 cursor-pointer'>
                                                <img className='object-fit w-[80px] max-h-[80px]' src="https://images.pexels.com/photos/7590707/pexels-photo-7590707.jpeg" alt="" />
                                                {/* right collage */}
                                                <div className='flex flex-col justfiy-center p-2'>
                                                    <h1 className='text-xl font-bold'>Pornstar</h1>
                                                    <p>
                                                    Lorem ipsum dipsum
                                                    </p>
                                                </div>
                                        </div>

                                        {/* collage item */}
                                        <div className='flex border-b border-gray-200 p-4 gap-4 hover:bg-gray-200 duration-200 cursor-pointer'>
                                                <img className='object-fit w-[80px] max-h-[80px]' src="https://images.pexels.com/photos/5322785/pexels-photo-5322785.jpeg" alt="" />
                                                {/* right collage */}
                                                <div className='flex flex-col justfiy-center p-2'>
                                                    <h1 className='text-xl font-bold'>Pornstar</h1>
                                                    <p>
                                                    Lorem ipsum dipsum
                                                    </p>
                                                </div>
                                        </div>
                                </div>
                            </div>
                            {/* item */}
                            <div className='shadow-2xl'>
                                <div className='w-full bg-gray-100'>
                                    <h1 className='p-4 text-2xl md:text-3xl'>Tags</h1>
                                </div>
                                <div className='p-4 flex gap-2  flex-wrap bg-white'>
                                        <span className='p-2 text-sm bg-black text-white'>
                                            Porn
                                        </span>
                                        <span className='p-2 text-sm bg-gray-200'>
                                            Porn
                                        </span>
                                        <span className='p-2 text-sm bg-gray-200'>
                                            Porn
                                        </span>
                                        <span className='p-2 text-sm bg-gray-200'>
                                            Porn
                                        </span>
                                        <span className='p-2 text-sm bg-gray-200'>
                                            Porn
                                        </span>
                                        <span className='p-2 text-sm bg-gray-200'>
                                            Porn
                                        </span>
                                        <span className='p-2 text-sm bg-gray-200'>
                                            Porn
                                        </span>
                                        <span className='p-2 text-sm bg-gray-200'>
                                            Porn
                                        </span>
                                        <span className='p-2 text-sm bg-gray-200'>
                                            Porn
                                        </span>
                                        <span className='p-2 text-sm bg-gray-200'>
                                            Porn
                                        </span>
                                        <span className='p-2 text-sm bg-gray-200'>
                                            Porn
                                        </span>
                                        <span className='p-2 text-sm bg-gray-200'>
                                            Porn
                                        </span>
                                        <span className='p-2 text-sm bg-gray-200'>
                                            Porn
                                        </span>

                                </div>
                            </div>
                        </div>

                </div>
        </div>
        {/* footer */}
        <div className='w-full bg-gray-800 text-white p-6'>
                <div className='px-4 flex gap-4 pt-2'>
                        <button className='px-6 py-3 bg-gray-600 text-black rounded-md cursor-pointer text-lg'>
                            Previous
                        </button>
                        <button className='px-6 py-3 bg-black text-gray-600 rounded-md cursor-pointer text-lg'>    
                            next
                        </button>
                </div>
                <div className='py-6'>

                </div>
        </div>
    </div>
  )
}

export default Home