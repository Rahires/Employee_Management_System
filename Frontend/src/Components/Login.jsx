import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Dashboard from './Dashboard'
import Logout from './Logout'

const Login = () => {

    //State for obj
    const [obj,setObj]=useState({username:'',password:''})

    //State for Navigate to signup
    let Signup=useNavigate()
    
    //State for User
    let User=JSON.parse(localStorage.getItem("User"))

    //Form Function 
    async function Form(e)
    {
        e.preventDefault()
        let {data}=await axios.post(`http://127.0.0.1:8000/Api/users/Login/`,obj)
        localStorage.setItem("User",JSON.stringify(data.username))
        localStorage.setItem("User_Data",JSON.stringify(data))
        setObj({username:'',password:''})
    }

    //Input Function 
    function Input(e)
    {
        const {name,value}=e.target 
        setObj({...obj,[name]:value})
    }

  return (
    <>
    <center>
        {
            User==null ? <>
                    <hr />
        <h2 style={{backgroundColor:'cornflowerblue',color:'black'}}>Log In</h2>
        <hr />
        <form onSubmit={Form}>
            <fieldset>
                <div>
                    <input type="text" name='username' onChange={Input} value={obj.username} placeholder='Username' required />
                </div>
                <br />
                <div>
                    <input type="password" name='password' onChange={Input} value={obj.password} placeholder='Password' required />
                </div>
                <br />
                <button type='submit'>Log In</button> {"  "}
                <button onClick={()=>Signup('/Signup')}>Sign Up</button>
            </fieldset>
        </form>

             </> :<Logout/>
        }
        <hr />
        {
            User&&(
                <>
                <Dashboard/>
                </>
            )
        }
    </center>

    </>
  )
}

export default Login