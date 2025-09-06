import React from 'react'
import UserConProvider from './Context/UserConProvider'
import Login from './Login'
import Profile from './Profile'



const App = () => {
  return (
   <UserConProvider>
    
    <Login></Login>
    <Profile></Profile>
   </UserConProvider>
  )
}

export default App