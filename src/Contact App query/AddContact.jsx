import { useMutation } from '@tanstack/react-query';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios'
const AddContact = () => {
    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");
    const [error,setError] = useState(null);
    const navigate = useNavigate();

    const addMutation = useMutation({
        mutationFn:async(values) => axios.post('http://localhost:3000/users',values),
        onSuccess:() =>{
            navigate('/');
        },
        onError:()=>{
            setError({message:"Error creating user"});
        }
    })

    const handleSubmit = (e) =>{
        e.preventDefault();
        if(username.trim() && password.trim())
            addMutation.mutate({username,password});
        else
            setError({message:"Invalid"});
    }

  return (
    <div>
            <h2>Create user</h2>
            <form onSubmit={handleSubmit}>
                <input placeholder='Enter username' type="text" value={username} onChange={(e) => setUsername(e.target.value)} /><br/>
                <input placeholder='Enter password' type="password" value={password} onChange={(e) => setPassword(e.target.value)} /><br/>
                <button type='submit'>create</button>
            </form>
            {error && <p>{error.message}</p>}
    </div>
  )
}

export default AddContact