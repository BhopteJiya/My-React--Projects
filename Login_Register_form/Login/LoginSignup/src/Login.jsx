import React from 'react'
import { Link } from 'react-router-dom'

const Login = () => {
  return (
    <div className='border-1 border-black rounded-xl  bg-green-100 vh-100 flex justify-center items-center' >

    <div className='border-1 border-black rounded-xl shadow-emerald-600 bg-green-50 p-5
     shadow-md' >
         <h1 className=' text-center'>Login</h1>
    
      <div>
        <p>Email</p>
        <input className='border-1 border-black rounded text-center' type="email" placeholder='Enter Email' />
      </div>
      <div>
        <p>Password</p>
        <input className='border-1 border-black rounded text-center' type="text" placeholder='Enter password' />
      </div>
       <button className='mt-2 btn btn-primary  mb-2  ' >Login</button>
      <p className='text-sm' >If don't Have an Account</p>

      <Link  to="/"  className=" btn btn-secondary  ">Register</Link>
    </div>
    </div>
  )
}

export default Login