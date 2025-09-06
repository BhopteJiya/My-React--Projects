import React, { useContext,useState } from 'react'
import UserContext from './Context/UserContext';


const Profile = () => {
  const{user }=useContext(UserContext);
  
  if(!user)return <div>Please Login</div>
  
    return <div>welcome {user.username}</div>
}

export default Profile