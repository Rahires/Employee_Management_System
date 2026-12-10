import axios from 'axios'
import React from 'react'
import { useNavigate } from 'react-router-dom'

const Logout = () => {

    //State for Navigate
    let Navigate=useNavigate()

    //Logout Function 
    async function Logout()
    {
      localStorage.removeItem("User")
      let {data}=await axios.post(`http://127.0.0.1:8000/Api/users/Logout/`,{})
      alert(data.Message)
        Navigate('/')
    }

  return (
    <>
    <button onClick={Logout}>Log Out</button>
    </>
  )
}

export default Logout