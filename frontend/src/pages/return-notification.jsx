import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './return-notifications.css'

function ReturnNotifications() {

  const [notifications, setNotifications] = useState([])
  const user = JSON.parse(localStorage.getItem('user'))
  const fetchNotifications = () => {
    // axios.get('http://127.0.0.1:5000/return-notifications', {
    //   params: {
    //     email: user.email
    //   }
    // })
    axios.get(`${import.meta.env.VITE_API_URL}/return-notifications`, {
  params: {
    email: user.email
  }
})
    .then(response => {
      setNotifications(response.data.Notifications)
    })
    .catch(error => {
      console.log(error)
      alert("Unable to fetch return notifications")
    })
  }

  useEffect(() => {
    fetchNotifications()
  }, [])

  const handleConfirm = (request_id) => {
    // axios.post('http://127.0.0.1:5000/confirm-return', {
    //   request_id: request_id,
    //   seller_email: user.email
    // })
    axios.post(`${import.meta.env.VITE_API_URL}/confirm-return`, {
  request_id: request_id,
  seller_email: user.email
})
    .then(response => {
      alert(response.data.Message)
      fetchNotifications()
    })
    .catch(error => {
      console.log(error)
      alert(error.response?.data?.Message || "Unable to confirm return")
    })
  }
  return (
    <div className="return-notifications">
      <h1>RETURN NOTIFICATIONS</h1>
      {notifications.length === 0 ? (
        <h3>No return notifications found</h3>
      ) : (
        notifications.map(notification => (
          <div className="notification-card" key={notification.request_id}>
            <img src={notification.product?.image} alt={notification.product?.product_name} width="200" />
            <h2>{notification.product?.product_name}</h2>
            <p><strong>Rent:</strong> ₹{notification.product?.rent}</p>
            <p><strong>Place:</strong> {notification.product?.place}</p>
            <p><strong>Request ID:</strong> {notification.request_id}</p>
            <p><strong>Renter:</strong> {notification.requester_email}</p>
            <p><strong>Status:</strong> {notification.return_status}</p>
            <button onClick={() => handleConfirm(notification.request_id)}>Confirm Return</button>
          </div>
        ))
      )}
    </div>
  )
}

export default ReturnNotifications