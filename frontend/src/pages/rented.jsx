import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './rented.css'

function Rented() {

  const [rentals, setRentals] = useState([])
  const user = JSON.parse(localStorage.getItem('user'))
  const fetchRentals = () => {
    // axios.get('http://127.0.0.1:5000/rented', {
    //   params: {
    //     email: user.email
    //   }
    // })
    axios.get(`${import.meta.env.VITE_API_URL}/rented`, {
  params: {
    email: user.email
  }
})
    .then(response => {
      setRentals(response.data.Products)
    })
    .catch(error => {
      console.log(error)
      alert("Unable to fetch rented products")
    })
  }

  useEffect(() => {
    fetchRentals()
  }, [])

  const handleReturn = (request_id) => {
    // axios.post('http://127.0.0.1:5000/return-product', {
    //   request_id: request_id,
    //   requester_email: user.email
    // })
    axios.post(`${import.meta.env.VITE_API_URL}/return-product`, {
  request_id: request_id,
  requester_email: user.email
})
    .then(response => {
      alert(response.data.Message)
      fetchRentals()
    })
    .catch(error => {
      console.log(error)
      alert(error.response?.data?.Message || "Unable to request return")
    })
  }
  return (
    <div className="rented">
      <h1>MY RENTALS</h1>
      {rentals.length === 0 ? (
        <h3>No rental requests found</h3>
      ) : (
        rentals.map(rental => (
          <div className="rental-card" key={rental.request_id}>
            <img src={rental.product?.image} alt={rental.product?.product_name} width="200" />
            <h2>{rental.product?.product_name}</h2>
            <p><strong>Rent:</strong> ₹{rental.product?.rent}</p>
            <p><strong>Place:</strong> {rental.product?.place}</p>
            <p><strong>Request ID:</strong> {rental.request_id}</p>
            <p><strong>Status:</strong> {rental.status}</p>
            <p><strong>Return Status:</strong> {rental.return_status}</p>
            {rental.status === 'Ongoing' &&
             rental.return_status === 'Not Requested' && (
              <button onClick={() => handleReturn(rental.request_id)}>Request Return</button>
            )}
            {rental.return_status === 'Requested' && (
              <p>Waiting for seller to confirm return.</p>
            )}
          </div>
        ))
      )}
    </div>
  )
}

export default Rented