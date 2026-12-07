import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'
import './login.css'

function Login() {

  const navigate = useNavigate()
  const [user, setUser] = useState({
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
    // axios.post('http://127.0.0.1:5000/login', user)
    axios.post(`${import.meta.env.VITE_API_URL}/login`, user)
    .then(response => {
      localStorage.setItem('isLoggedIn', 'true')
      localStorage.setItem('user', JSON.stringify(response.data.user))
      alert(response.data.Message)
      navigate('/')
    })
    .catch(error => {
      console.log(error)
      alert(error.response?.data?.Message || 'Login failed')
    })
  }

  return (
    <div className='login'>
      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>LOGIN</legend>
          <div className="content">
            <label htmlFor="email">Email :</label>
            <input type="email" id="email" name="email" value={user.email} onChange={handleChange} required />
            <br /><br />
            <label htmlFor="password">Password :</label>
            <input type="password" id="password" name="password" value={user.password} onChange={handleChange} required />
            <br /><br />
            <input type="submit" value="Login" />
            <br /><br />
            <p>Don't have an account?</p>
            <button type="button" onClick={() => navigate('/signup')}>Signup</button>
          </div>
        </fieldset>
      </form>
    </div>
  )
}

export default Login