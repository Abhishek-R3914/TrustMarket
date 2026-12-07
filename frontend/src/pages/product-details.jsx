import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import './product-details.css'

function ProductDetails() {

  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    // axios.get(`http://127.0.0.1:5000/product-details/${id}`)
    axios.get(`${import.meta.env.VITE_API_URL}/product-details/${id}`)
    .then(response => {
      setProduct(response.data.Product)
    })
    .catch(error => {
      console.log(error)
      alert("Unable to fetch product details")
    })
    .finally(() => {
      setLoading(false)
    })
  }, [id])
  const handleRequest = () => {
    const user = JSON.parse(localStorage.getItem('user'))
    // axios.post('http://127.0.0.1:5000/rental-request', {
    //   product_id: product.product_id,
    //   requester_email: user.email
    // })
    axios.post(`${import.meta.env.VITE_API_URL}/rental-request`, {
  product_id: product.product_id,
  requester_email: user.email
})
    .then(response => {
      alert(response.data.Message)
    })
    .catch(error => {
      console.log(error)
      alert(error.response?.data?.Message || "Unable to send rental request")
    })
  }
  if (loading) {
    return <h2>Loading...</h2>
  }
  if (!product) {
    return <h2>Product not found</h2>
  }
  return (
    <div className="product-details">
      <div className="product-image">
        <img src={product.image} alt={product.product_name} />
      </div>
      <div className="product-info">
        <h1>{product.product_name}</h1>
        <p>{product.description}</p>
        <p><strong>Purchase Year:</strong> {product.year}</p>
        <p><strong>Condition:</strong> {product.condition}</p>
        <p><strong>Rent:</strong> ₹{product.rent}</p>
        <p><strong>Place:</strong> {product.place}</p>
        <button onClick={handleRequest}>Request Rental</button>
      </div>
    </div>
  )
}

export default ProductDetails