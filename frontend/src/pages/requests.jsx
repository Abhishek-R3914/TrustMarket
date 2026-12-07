import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './requests.css'

function Requests() {

  const [requests, setRequests] = useState([])
  const user = JSON.parse(localStorage.getItem('user'))
  const fetchRequests = () => {
    // axios.get('http://127.0.0.1:5000/seller-requests', {
    //   params: {
    //     email: user.email
    //   }
    // })
    axios.get(`${import.meta.env.VITE_API_URL}/seller-requests`, {
  params: {
    email: user.email
  }
})
    .then(response => {
      setRequests(response.data.Requests)
    })
    .catch(error => {
      console.log(error)
      alert("Unable to fetch requests")
    })
  }

  useEffect(() => {
    fetchRequests()
  }, [])
  const handleApproval = (request_id, status) => {
    // axios.post('http://127.0.0.1:5000/rental-approval', {
    //   request_id: request_id,
    //   status: status,
    //   seller_email: user.email
    // })
    axios.post(`${import.meta.env.VITE_API_URL}/rental-approval`, {
  request_id: request_id,
  status: status,
  seller_email: user.email
})
    .then(response => {
      alert(response.data.Message)
      fetchRequests()
    })
    .catch(error => {
      console.log(error)
      alert(error.response?.data?.Message || "Unable to update request")
    })
  }
  return (
    <div className="requests">
      <h1>SELLER REQUESTS</h1>
      {requests.length === 0 ? (
        <h3>No rental requests found</h3>
      ) : (
        requests.map(request => (
          <div className="request-card" key={request.request_id}>
            <img src={request.product?.image} alt={request.product?.product_name} width="200" />
            <h2>{request.product?.product_name}</h2>
            <p><strong>Rent:</strong> ₹{request.product?.rent}</p>
            <p><strong>Place:</strong> {request.product?.place}</p>
            <p><strong>Request ID:</strong> {request.request_id}</p>
            <p><strong>Requester:</strong> {request.requester_email}</p>
            <p><strong>Status:</strong> {request.status}</p>
            {request.status === 'Pending' && (
              <div>
                <button onClick={() => handleApproval(request.request_id, 'Ongoing')}>Accept</button>
                <button onClick={() => handleApproval(request.request_id, 'Rejected')}>Reject</button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  )
}

export default Requests