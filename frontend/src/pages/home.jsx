import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import './home.css'
import carousal1 from '../assets/carousal1.jpg'
import carousal2 from '../assets/carousal2.jpg'
import carousal3 from '../assets/carousal3.jpg'
const API_URL = import.meta.env.VITE_API_URL

function Home() {
    const [products, setProducts] = useState([])
    const navigate = useNavigate()
    useEffect(() => {
        // axios.get('http://127.0.0.1:5000/')
        axios.get(`${import.meta.env.VITE_API_URL}/`)
        .then(response => {
            setProducts(response.data.Products)
        })
        .catch(error => {
            console.log(error)
        })
    }, [])
    return (
        <div className='home-page'>
            <div id="carouselExampleCaptions" className="carousel slide" data-bs-ride="carousel">
                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
                </div>
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src={carousal1} className="d-block w-100" alt="Rental products" />
                        <div className="carousel-caption d-none d-md-block">
                            <h5>Welcome to TrustMarket</h5>
                            <p>Rent what you need. Share what you own.</p>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <img src={carousal2} className="d-block w-100" alt="Available products" />
                        <div className="carousel-caption d-none d-md-block">
                            <h5>Find Products Easily</h5>
                            <p>Discover useful products available for rent.</p>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <img src={carousal3} className="d-block w-100" alt="Share products" />
                        <div className="carousel-caption d-none d-md-block">
                            <h5>Earn by Sharing</h5>
                            <p>List your unused products and earn extra income.</p>
                        </div>
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>
            <div className="container mt-5">
                <h2 className="text-center mb-4">Available Products</h2>
                <div className="home-cards">
                    {products.length === 0 ? (
                        <h4 className="text-center">No products available</h4>
                    ) : (
                        products.map(product => (
                            <div className="card" key={product.product_id}>
                                <img src={product.image} className="card-img-top" alt={product.product_name} />
                                <div className="card-body">
                                    <h5 className="card-title">{product.product_name}</h5>
                                    <p className="card-text">₹{product.rent} / day</p>
                                    <button className="btn btn-primary" onClick={() => navigate(`/product-details/${product.product_id}`)} >View Details</button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    )
}

export default Home