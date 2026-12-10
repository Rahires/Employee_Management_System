import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Signup = () => {

    //State for object 
    const [obj,setObj]=useState({first_name:'',last_name:'',email:'',username:'',password:'',is_staff:'Select Status'})

    //State for Navigate
    let Navigate=useNavigate()

    //Form Function 
    function Form(e)
    {
        e.preventDefault()
        Adduser(obj)
        setObj({first_name:'',last_name:'',email:'',username:'',password:'',is_staff:'Select Status'})
    }

    //Input Function 
    function Input(e)
    {
        const {name,value}=e.target 
        setObj({...obj,[name]:value})
    }

    //Function Adduser
    async function Adduser(obj)
    {
       let {data}= await axios.post(`http://127.0.0.1:8000/Api/users/Signup/`,obj)
    }

    return (
        <>
            <center>
                <hr />
                <h2>Sign Up</h2>
                <hr />
                <form onSubmit={Form}>
                    <fieldset>
                        <label htmlFor="first_name">First Name</label>
                        <br />
                        <br />
                        <input type="text" name='first_name' onChange={Input} value={obj.first_name} placeholder='Enter your first name here' required />
                        <br />
                        <br />
                        <label htmlFor="last_name">Last Name</label>
                        <br />
                        <br />
                        <input type="text" name='last_name' onChange={Input} value={obj.last_name} placeholder='Enter your last name here' required />
                        <br />
                        <br />
                        <label htmlFor="email">Email</label>
                        <br />
                        <br />
                        <input type="email" name='email' onChange={Input} value={obj.email} placeholder='Enter your email here' required />
                        <br />
                        <br />
                        <label htmlFor="username">Username</label>
                        <br />
                        <br />
                        <input type="text" name='username' onChange={Input} value={obj.username} placeholder='Enter your username here' required />
                        <br />
                        <br />
                        <label htmlFor="password">Password</label>
                        <br />
                        <br />
                        <input type="text" name='password' onChange={Input} value={obj.password} placeholder='Enter your password here' required />
                        <br />
                        <br />
                        <label htmlFor="is_staff">Staff Status</label>
                        <br />
                        <br />
                        <select name="is_staff" onChange={Input} value={obj.is_staff} required >
                            <option value="Select Status">Select Status</option>
                            <option value="true">Active</option>
                            <option value="false">Inactive</option>
                        </select>
                        <br />
                        <br />
                        <button type='submit'>Sign Up</button> {"  "}
                        <button onClick={()=>Navigate('/')}>Log In</button>
                    </fieldset>
                </form>
            </center>
        </>
    )
}

export default Signup