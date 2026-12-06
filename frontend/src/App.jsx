import React from 'react'
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'
import Navbar from './components/navbar'
import Foot from './components/footer'
import Login from './pages/login'
import Signup from './pages/signup'
import Home from './pages/home'
import AddProduct from './pages/add-product'
import ProductDetails from './pages/product-details'
import Profile from './pages/profile'
import Rented from './pages/rented'
import Requests from './pages/requests'
import ReturnNotifications from './pages/return-notification'
import ProtectedRoute from './pages/protected-route'
import './App.css'


function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Foot />
    </>
  )
}
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/add-product" element={<AddProduct />} />
            <Route path="/product-details/:id" element={<ProductDetails />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/rented" element={<Rented />} />
            <Route path="/requests" element={<Requests />} />
            <Route path="/return-notifications" element={<ReturnNotifications />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App