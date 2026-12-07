import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import './signup.css'

function Signup() {

  const navigate = useNavigate()

  const [user, setUser] = useState({
    name: '',
    phone: '',
    email: '',
    password: ''
  })

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // axios.post('http://127.0.0.1:5000/signup', user)
    axios.post(`${import.meta.env.VITE_API_URL}/signup`, user)
    .then(response => {
      alert(response.data.message)
      navigate('/login')
    })
    .catch(error => {
      console.log(error)
      alert(error.response?.data?.Message || 'Signup failed')
    })
  }

  return (
    <div className='signup'>
      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>REGISTER</legend>
          <label htmlFor="name">Name :</label>
          <input type="text" id="name" name="name" value={user.name} onChange={handleChange} required />
          <br /><br />
          <label htmlFor="phone">Phone :</label>
          <input type="tel" id="phone" name="phone" value={user.phone} onChange={handleChange} required />
          <br /><br />
          <label htmlFor="email">Email :</label>
          <input type="email" id="email" name="email" value={user.email} onChange={handleChange} required />
          <br /><br />
          <label htmlFor="password">Password :</label>
          <input type="password" id="password" name="password" value={user.password} onChange={handleChange} required />
          <br /><br />
          <input type="submit" value="Register" />
          <input type="reset" value="Reset" />
        </fieldset>
      </form>
    </div>
  )
}

export default Signup