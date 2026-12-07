import React,{useState} from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'
import "./add-product.css"

function AddProduct() {
  const [product,setProduct] = useState({
    product_name:'',
    description:'',
    year:'',
    image:'',
    condition:'perfect',
    rent:'',
    place:'',
  })
  const handleProduct = (e)=>{
    setProduct({
      ...product,
      [e.target.name] : e.target.value
    })
  }
const handleImage = (e)=>{
  const file = e.target.files[0]
  if (file){
    const reader = new FileReader()
    reader.onloadend = ()=>{
      setProduct(prev=>({
        ...prev,
        image:reader.result
      }))
    }
    reader.readAsDataURL(file)
  }

}

  const navigate = useNavigate()
  const handleSubmit=(e)=>{
    e.preventDefault()
    const user = JSON.parse(localStorage.getItem('user'))
    // axios.post('http://127.0.0.1:5000/add-product',{
    //   ...product,
    //   seller_email:user.email
    // })
    axios.post(`${import.meta.env.VITE_API_URL}/add-product`, {
  ...product,
  seller_email: user.email
})
    .then(response=>{
      alert(response.data.Message)
      navigate('/')
    })
    .catch(error=>{
      console.log(error)
      alert("Unable to add product")
    })
  }
  return (
    <div className='add-product'>
      <form onSubmit={handleSubmit} >
        <fieldset>
          <legend>ADD PRODUCT</legend>
          <label htmlFor="prod-name">Product Name :</label>
          <input type="text" id='prod-name' name='product_name' value={product.product_name} onChange={handleProduct} required/>
          <br /><br />
          <label htmlFor="description">Description :</label>
          <textarea name="description" id="description" placeholder='Enter product description' value={product.description} onChange={handleProduct} required></textarea>
          <br /><br />
          <label htmlFor="year">Purchase Year :</label>
          <input type="number" id="year" name="year" value={product.year} onChange={handleProduct}  required/>
          <br /><br />
          <label htmlFor="image">Product Images :</label>
          <input type="file" accept="image/*" id='image' name="image" onChange={handleImage} required />
          <br /><br />
          <label htmlFor="condition">Condition :</label>
          <select name="condition" id="condition" value={product.condition} onChange={handleProduct} required>
            <option value="perfect">Perfect</option>
            <option value="medium">Medium</option>
            <option value="below_average">Below Average</option>
          </select>
          <br /><br />
          <label htmlFor="rent">Rent :</label>
          <input type="number" id="rent" name="rent" value={product.rent} onChange={handleProduct} required />
          <br /><br />
          <label htmlFor="place">Place :</label>
          <input type="text" id="place" name="place" value={product.place} onChange={handleProduct} required />
          <br /><br />
          <div className="product-buttons" value="Add Product">
            <input type="submit" />
          </div>

        </fieldset>
      </form>
    </div>
  )
}

export default AddProduct
