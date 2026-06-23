import React, { useEffect, useState } from 'react'
import {useNavigate} from 'react-router-dom'
import axios from 'axios'
const Home = () => {
    const [contacts,setContacts] = useState([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState(null);
    const navigate = useNavigate();
    const fetchApi = async() =>{
        setError(null);
        try{
            const response = await axios.get('http://localhost:3000/contacts');
            setContacts(response.data);
        }catch(error){
            setError(error);
        }finally{
            setLoading(false);
        }
    }
    useEffect(() =>{
            fetchApi();
    },[]);

    //edit contact remove contact

    const removeContact = async(id) =>{
        try{
            await axios.delete(`http://localhost:3000/contacts/${id}`);
            fetchApi();
            alert("Contact deleted");
        }catch(error){
            console.error(error);
        }
    }
    const editContact = (id) =>{ navigate(`/editcontact/${id}`); }


  return (
    <div className='home'>
        <h2 className='header'>Contacts</h2>
        {contacts.map(contact =><div className='contact-info'>
                {error && <div className='error-message'>{error.message}</div>}
                {loading && <div className='loading-message'>Loading...</div>}
                <div className='personal-info' key={contact.id}>
                <h2>Name: {contact.name}</h2>
                <h2>Email: {contact.email}</h2>
                </div>
                <div className='buttons'>
                <button onClick={() =>removeContact(contact.id)}>remove</button>
                <button onClick={() =>editContact(contact.id)}>edit</button>
                </div>
            </div>)}
    </div>
  )
}

export default Home