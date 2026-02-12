import React from 'react'
import { Link, Outlet} from 'react-router-dom';
import { useParams } from 'react-router-dom';
import NavBar from './NavBar';

const Products = ({user}) => {
  const {newName} = useParams()
  let displayName = newName ? newName.replace("-", " ") : "Guest"
 console.log(user);
  return (
    <div>
    <NavBar/>
    <h1>Welcome, {displayName}!</h1>
    <h1>Products Page</h1>
    <Link to="/products/list">ProductList</Link>
    <Link to="/products/details">ProductDetails</Link>
    <Outlet/>
  
    </div>
  )
}

export default Products