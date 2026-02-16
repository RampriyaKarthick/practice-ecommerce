import React, {useEffect, useState} from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import  "../assets/App.css"

const ProductList = () => {

    const [products, setProducts] = useState([])

   useEffect(() =>{
   fetch("http://localhost:4000/products",{method:"GET"}) 
   .then((res)=>{return res.json()}) 
   .then((data)=>{console.log(data); setProducts(data[0].data)})
},[])



  return (
    <div>
    
    <section className='products'>
        {products.map((product) => (
            
                <Card key={product.id} style={{ width: '18rem' }} className='product'>
                <center>
  <Card.Img variant="top" src={product.image} style={{ width: '9rem' }}/>
                </center>
            
    
      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text style={{overflow:"scroll"}}>
          {product.description}
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
        )
         
         )}
    </section></div>
  )
}

export default ProductList