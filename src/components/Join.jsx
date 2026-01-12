import React from 'react'
import { useNavigate } from 'react-router-dom'

const Join = ()=> {
  const navigate = useNavigate();
  return (
    <div className='SignInPage'>
      <h2>Login Page</h2>
      <input type="email" placeholder='enter your email' required/>
      <input type="password" placeholder='enter your password' required/>
      <input type="password" placeholder='re-enter your password' required/>
      <button>Submit</button>
      <button><a href="#signUp">SignUp</a></button>
      <button onClick={()=>navigate("/")}>Home</button>
    </div>
  )
}
export default Join
