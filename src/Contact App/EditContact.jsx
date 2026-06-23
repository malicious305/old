import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const EditContact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchApi = async () => {
    setError(null);
    try {
      const response = await axios.get(`http://localhost:3000/contacts/${id}`);
      const { name, email } = response.data;
      setName(name);
      setEmail(email);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApi();
  }, [id]);

  const putApi = async (name, email) => {
    try {
      await axios.put(`http://localhost:3000/contacts/${id}`, { name, email });
      alert("Contact updated");
      navigate('/');
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() && email.trim()) {
      putApi(name, email);
    } else {
      alert("Please fill in both name and email");
    }
  };

  const goBack = () => {
    navigate('/');
  };

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error.message}</h2>;

  return (
    <div>
      <h2>Edit Contact</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder='Enter name'
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder='Enter email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <div className='buttons'>
          <button type='submit'>Save</button>
          <button type='button' onClick={goBack}>Back</button>
        </div>
      </form>
    </div>
  );
};

export default EditContact;
