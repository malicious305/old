import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';

const EditContact = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const { data: user, error, isLoading } = useQuery({
    queryKey: ['user', id],
    queryFn: async () => {
      const response = await axios.get(`http://localhost:3000/users/${id}`);
      return response.data;
    },
  });

  // Postavi stanje kad se user podaci promene
  useEffect(() => {
    if (user) {
      setUsername(user.username);
      setPassword(user.password);
    }
  }, [user]);

  const editMutation = useMutation({
    mutationFn: async (values) => await axios.put(`http://localhost:3000/users/${id}`, values),
    onSuccess: () => {
      navigate('/');
    },
    onError: () => {
      alert('Error editing user');
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim() && password.trim()) {
      editMutation.mutate({ username, password });
    } else {
      alert('Invalid input');
    }
  };

  if (isLoading) return <h2>Loading...</h2>;
  if (error) return <h2>Error loading user data</h2>;

  return (
    <div>
      <h2>Edit user</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Enter username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        /><br />
        <input
          placeholder="Enter password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        /><br />
        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default EditContact;
