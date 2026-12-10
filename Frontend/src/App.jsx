import React from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Login from './Components/Login'
import Signup from './Components/Signup'
import Dashboard from './Components/Dashboard'
import Protect from './Components/Protect'
import Profile from './Components/Profile'

const App = () => {
  return (
    <>
      <hr />
      <h1 style={{ backgroundColor: 'cornflowerblue', color: 'black' }}>Welcome To Employee Management System !....</h1>
      <hr />
      <Routes>
        <Route path='/' element={<Login />}></Route>
        <Route path='/Signup' element={<Signup />}></Route>
        <Route element={<Protect/>}>
        <Route path='/Dashboard' element={<Dashboard/>}></Route>
        <Route path='/Profile/:id' element={<Profile/>}></Route>
        </Route>
      </Routes>
    </>
  )
}

export default App