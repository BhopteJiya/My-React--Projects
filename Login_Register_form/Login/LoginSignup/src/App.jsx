import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import Register from './register';
import {BrowserRouter, Routes, Route}from 'react-router-dom';
import Login from './Login';


function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Register></Register>} ></Route>
       <Route path='/login' element={<Login> </Login>} ></Route>

    </Routes>
    </BrowserRouter>
  )
}

export default App
