import React from 'react'
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';;


const Register = () => {

     const [name, setName] = useState("");
     const [email, setEmail] = useState("");
     const [password, setPassword] = useState("");

const handleRegister = (e) => {
  e.preventDefault();

  axios.post('http://127.0.0.1:3001/', {
    name,
    email,
    password
  })
  .then(result => console.log(result))
  .catch(err => console.log(err));
}

  

  return (
  <>
<div className= "border-1 border-black rounded-xl  bg-green-100 vh-100 flex justify-center items-center ">
      <div  className='border-1 border-black rounded-xl inline-block  shadow-emerald-600 p-5 bg-emerald-50  ' >

      <h1 className='text-center'>Register</h1>
      <div><p>Name</p>
     <input className='border-1 border-black rounded text-center' type="text" placeholder='Enter name'  onChange={(e)=>setName(e.target.value)}/>
      </div>
      <div>
        <p>Email</p>
        <input className='border-1 border-black rounded text-center' type="email" placeholder='Enter Email'  onChange={(e)=>setEmail(e.target.value)} />
      </div>
      <div>
        <p>Password</p>
        <input className='border-1 border-black rounded text-center' type="text" placeholder='Enter password'  onChange={(e)=>setPassword(e.target.value)}/>
      </div>
      <button className='mt-2 btn btn-primary  mb-2  'onClick={handleRegister} >Register</button>
      <p className='text-sm' >If Already Have an Account</p>

      <Link  to="/login"  className=" btn btn-secondary  ">Login</Link>
     </div>
      </div>
    </>
  )
}

export default Register