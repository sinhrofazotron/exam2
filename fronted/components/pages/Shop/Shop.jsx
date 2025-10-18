import React, {useState, useEffect}  from 'react'
import Cart from '../../Cart/Cart'
import './Shop.css'


export default function Shop() {

    const[products, setProducts] = useState([])

     useEffect(() => {
  
    const api = 'http://127.0.0.1:9001/products'

    fetch(api)
    .then(result => result.json())
    .then((result) => {
      //console.log(result)
      setProducts(result.data)
    })
    
  }, [])


  return (
    <div className='main'>
       { products.map((item) =>  <Cart key={item.id} header={item.header}  price={item.price}/> )} 
    </div>
  )
}
