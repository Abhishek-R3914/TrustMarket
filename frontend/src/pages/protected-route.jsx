import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

function ProtectedRoute() {
    const isLoggedIn = localStorage.getItem('isLoggedIn')
    return isLoggedIn ? <Outlet /> : <Navigate to="/login" />
}

export default ProtectedRoute