import React from 'react'
import NavBar from './NavBar'
import { useNavigate } from "react-router-dom";

const Login = ({user, setUser, setInput, input}) => {

  const navigate = useNavigate();

  const onNameSubmit = (e) => {
    e.preventDefault();

    // Combine first and last name
    setUser({ 
      ...user, 
      name: `${input.firstName} ${input.lastName}` 
    });
    setInput({firstName: "", lastName: "" })
    

    navigate(`/products/${input.firstName}-${input.lastName}`);
  };

   const handleChange = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div>
    <NavBar/>
    <form className="row g-3 needs-validation" novalidate onSubmit={onNameSubmit}>
  <div className="col-md-4">
    <label htmlFor="validationCustom01" className="form-label">First name</label>
    <input type="text" className="form-control" id="validationCustom01"  name="firstName" value={input.firstName || ""}
            onChange={handleChange} required/>
    <div className="valid-feedback">
      Looks good!
    </div>
  </div>
  <div className="col-md-4">
    <label htmlFor="validationCustom02" className="form-label">Last name</label>
    <input type="text" className="form-control" id="validationCustom02"  name="lastName" value={input.lastName || ""}
            onChange={handleChange} required/>
    <div className="valid-feedback">
      Looks good!
    </div>
  </div>
  <div className="col-md-4">
    <label htmlFor="validationCustomUsername" className="form-label">Username</label>
    <div className="input-group has-validation">
      <span className="input-group-text" id="inputGroupPrepend">@</span>
      <input type="text" className="form-control" id="validationCustomUsername" aria-describedby="inputGroupPrepend" required/>
      <div className="invalid-feedback">
        Please choose a username.
      </div>
    </div>
  </div>
  
 
  
 
  <div className="col-12">
    <div className="form-check">
      <input className="form-check-input" type="checkbox" value="" id="invalidCheck" required/>
      <label className="form-check-label" htmlFor="invalidCheck">
        Agree to terms and conditions
      </label>
      <div className="invalid-feedback">
        You must agree before submitting.
      </div>
    </div>
  </div>
  <div className="col-12">
    <button className="btn btn-primary" type="submit" >Submit form</button>
  </div>
</form>

</div>
  )
}

export default Login