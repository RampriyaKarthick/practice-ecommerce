
import Home from './components/Home'
import SignUp from './components/SignUp'
import Login from './components/Login'
import Products from './components/Products'
import{BrowserRouter as Router,Routes,Route} from  'react-router-dom'
import ProductDetails from './components/ProductDetails'
import { useState } from 'react'
import ProductList from './components/ProductList'
import NavBar from './components/NavBar'

function App() { 
  const [user, setUser] = useState({});
const [input, setInput] = useState({
  firstName: "",
  lastName: ""
});

    

  return (
 <div>

  
   <Router>
    <NavBar/>
   
   <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/products" element={<Products user={user} setUser={setUser}/>}>
      <Route index element={<ProductList user={user} setUser={setUser}/>} />
    <Route path = "list" element={<ProductList/>}></Route>
    <Route path = "details" element={<ProductDetails/>}></Route>
      </Route>
        <Route path="/products/:newName" element={<Products user={user} setUser={setUser}/>} />


      <Route path="/signUp" element={<SignUp/>} />
     <Route 
  path="/login" 
  element={
    <Login 
      setUser={setUser}
      user={user}
      setInput={setInput}
      input={input}
    />
  } 
/>
      <Route path="/productDetails" element={<ProductDetails/>} />
      <Route path="*" element={<h1>404 Not Found</h1>}/>

   </Routes>

   </Router>
   
 </div>
  )
}

export default App
