import React, { useState } from 'react'

const App = () => {
  //sending data 
  const [fullName,setFullName] = useState("");
  const [email,setEmail] = useState("");
  const [sex,setSex] = useState('M');
  const [comment,setComment] = useState("");
  const [pornstars,setPornstars] = useState();
  return (
    <div className='flex flex-col items-center justify-center my-12 py-12'>
        <div className='p-4 border w-[500px]'>
              <input placeholder='Fullname' className='p-2 my-2 w-full border outline-0' type="text" value={fullName} onChange={(e) => setFullName(e.target.value)}/>
              <input placeholder='Email' className='p-2 my-2 w-full border outline-0' type="email" value={email} onChange={(e) => setEmail(e.target.value)}/>
              {/* radio */}
              <div className='flex items-center justify-center my-2 gap-4 cursor-pointer'>
              <label htmlFor="">
                <input type="radio" className='mr-2  p-2' value='male' checked={sex === 'male'} onChange={(e) => setSex(e.target.value)}/>Male
              </label>
              <label htmlFor="">
                <input type="radio" className='mr-2 p-2' value='female' checked={sex === 'female'} onChange={(e) => setSex(e.target.value)}/>Female
              </label>
              </div>  
              {/* select - option */}
              <select className='my-2 p-2 border cursor-pointer w-full outline-0' value={pornstars} onChange={(e) => setPornstars(e.target.value)}>
                  <option value="">Select pornstars</option>
                  <option value="Autumn Falls">Autumn Falls</option>
                  <option value="Savannah Bond">Savannah Bond</option>
                  <option value="Tommy King">Tommy King</option>
              </select>
              {/* textarea */}
              <textarea className='w-full outline-0 border p-2 my-2' rows='5' placeholder='Enter comment' value={comment} onChange={(e) => setComment(e.target.value)}>
              </textarea>
        </div>
        <div className='p-4 my-4 border w-[500px] flex flex-col justify-center'>
              <h1 className='py-2 text-xl'>Fullname: {fullName}</h1>
              <h1 className='py-2 text-xl'>Email: {email}</h1>
              <h1 className='py-2 text-xl'>Sex: {sex}</h1>
              <h1 className='py-2 text-xl'>Comment: {comment}</h1>
              <h1 className='py-2 text-xl'>Pornstar: {pornstars}</h1>
        </div>
    </div>
  )
}

export default App