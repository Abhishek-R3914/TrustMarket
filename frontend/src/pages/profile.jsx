import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './profile.css'
const API_URL = import.meta.env.VITE_API_URL

function Profile() {

  const [user, setUser] = useState(null)
  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem('user'))
    // axios.get('http://127.0.0.1:5000/profile', {
    //   params: {
    //     email: loggedUser.email
    //   }
   // })
   axios.get(`${import.meta.env.VITE_API_URL}/profile`, {
  params: {
    email: loggedUser.email
  }
})
    .then(response => {
      setUser(response.data.Details)
    })
    .catch(error => {
      console.log(error)
      alert("Unable to fetch profile details")
    })
  }, [])
  if (!user) {
    return <h2>Loading...</h2>
  }

  return (
    <div className="profile">
      <h1>MY PROFILE</h1>
      <div className="profile-details">
        <h2>{user.name}</h2>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
      </div>
    </div>
  )
}

export default Profile