import React, { useEffect, useState } from 'react'
import {useNavigate} from 'react-router-dom'
import axios from 'axios'
const CreateContact = () => {
    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const navigate = useNavigate();
    const postApi = async(name,email) =>{
        try{
            await axios.post('http://localhost:3000/contacts',{ name,email });
            setName("");
            setEmail("");
            alert("User created");
        }catch(error){
            console.error(error);
        }
    }

    const goBack = () =>{ navigate('/'); }

    const handleSubmit = (e) =>{
        e.preventDefault();
        if(name.trim() && email.trim()){
            postApi(name,email)
        }
    }


  return (
    <div>
        <h2>Create Contact</h2>
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder='Enter name' value={name} onChange={(e) =>setName(e.target.value)} />
            <input type="email" placeholder='Enter email' value={email} onChange={(e) =>setEmail(e.target.value)} />
            <div className='buttons'>
            <button type='submit'>Create</button> 
            <button type='buton' onClick={goBack}>Back</button> 
            </div>
        </form>    
    </div>
  )
}

export default CreateContact