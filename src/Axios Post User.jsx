import React, { useState } from 'react'
import axios from 'axios'
const App = () => { 
  //sending data
  const [fullName,setFullName] = useState("");
  const [email,setEmail] = useState("");
  const [sex,setSex] = useState("Male");
  const [pornstar,setPornstar] = useState("");
  const [comment,setComment] = useState("");
  const [error,setError] = useState(null);
  const [loading,setLoading] = useState(false);

  const handleSubmit = async(e) =>{
      e.preventDefault();
      if(fullName && email && sex && pornstar && comment){
        setError(null);
        setLoading(true);
        try{
          await axios.post('http://localhost:3000/contacts',{
            fullName:fullName,
            email:email,
            sex:sex,
            pornstar:pornstar,
            comment:comment
          });
          alert("User created");
          setFullName("");
          setEmail("");
          setSex("Male");
          setPornstar("");
          setComment("");
        }catch(err){
          setError(err);
        }finally{
          setLoading(false);
        }
      }else{
        setError({message:"Enter valid credentials"});
      }
  }


  return (
    <div className='flex flex-col items-center justify-center my-12 py-12 px-4'>
        <form onSubmit={handleSubmit} className='p-2 border w-[500px]'>
            <input type="text" placeholder='Fullname' className='p-2 outline-0 border w-full my-2' value={fullName} onChange={(e) => setFullName(e.target.value)} />
            <input type="email" placeholder='Email' className='p-2 outline-0 border w-full my-2' value={email} onChange={(e) => setEmail(e.target.value)} />
            {/* radio */}
            <div className='flex gap-4 items-center justify-center my-2'>
                  <label>
                      <input type="radio" value='Male' checked={sex === 'Male'} onChange={(e) => setSex(e.target.value)}/> Male
                  </label>
                  <label>
                      <input type="radio" value='Female' checked={sex === 'Female'} onChange={(e) => setSex(e.target.value)}/> Female
                  </label>
            </div>
            {/* select - option */}
            <select className='my-2 p-2 border cursor-pointer w-full' value={pornstar} onChange={(e) => setPornstar(e.target.value)}>
                <option value="">Select pornstar</option>
                <option value="Tommy King">Tommy King</option>
                <option value="Savannah Bond">Savannah Bond</option>
                <option value="Autumn Falls">Autumn Falls</option>
            </select>
            <textarea rows={5} placeholder='Enter comment' className='p-2 border  w-full my-2 outline-0' value={comment} onChange={(e) => setComment(e.target.value)}></textarea>
            <button disabled={loading} className='p-2 my-2 border cursor-pointer w-full'>
              {loading ? "Sending..." : "Send"}
            </button>
            {error && <p>{error.message}</p>}
        </form>
    </div>
  )
}

export default App