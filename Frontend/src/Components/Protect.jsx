import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const Protect = () => {
  let User=localStorage.getItem("User")
  console.log(User)
  return User ? <Outlet/> : <Navigate to='/' />
}

export default Protect