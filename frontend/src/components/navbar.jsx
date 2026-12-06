import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './navbar.css'

function Navbar() {

  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user'))
  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('user')
    navigate('/login')
  }
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">TrustMarket</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation" >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/add-product">Add Product</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/rented">My Rentals</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/requests">Seller Requests</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/return-notifications">Return Notifications</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/profile">Profile</Link>
            </li>
          </ul>
          <div className="d-flex align-items-center">
            <span className="text-white me-3">Welcome, {user?.name}</span>
            <button className="btn btn-outline-light" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar