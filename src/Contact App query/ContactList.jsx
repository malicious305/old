import React from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

const ContactList = () => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { data: users, error, isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const response = await axios.get('http://localhost:3000/users')
      return response.data
    }
  })

  const removeMutation = useMutation({
    mutationFn: async (userId) => axios.delete(`http://localhost:3000/users/${userId}`),
    onSuccess: () => {
      queryClient.invalidateQueries(['users'])
    },
    onError: () => {
      alert('Error deleting user')
    }
  })

  const addUser = () => {
    navigate('/addcontact')
  }

  const editUser = (id) => {
    navigate(`/editcontact/${id}`)
  }

  if (isLoading) {
    return <h2>Loading...</h2>
  }
  if (error) {
    return <h2>{error.message}</h2>
  }

  return (
    <div className='users'>
      <h2>Contact list</h2>
      <button onClick={addUser}>Add</button>
      <ul className='user-list'>
        {users.map((user) => (
          <li key={user.id}>
            <span>{user.username} - {user.password}</span>
            <button onClick={() => editUser(user.id)}>Edit</button>
            <button onClick={() => removeMutation.mutate(user.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ContactList
