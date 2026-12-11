import React, { useEffect, useState } from 'react'
import Logout from './Logout'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {

    //State for Employee
    const [employee,setEmployee]=useState([])

    //State for user
    let User=JSON.parse(localStorage.getItem("User"))

    //State for handle add
    const[ref,setRef]=useState(0)

    //State for Store Employee details 
    const [obj,setObj]=useState({Name:'',Position:'',City:'',Salary:'',Mob:'',Email:''})

    //State for Navigate
    let Navigate=useNavigate()

    //State for User_Data
    let User_Data=JSON.parse(localStorage.getItem("User_Data"))
    console.log(User_Data)

    //Form Function
    async function Form(e)
    {
        e.preventDefault()
        if (User=="admin") {
        if (obj.id) {
            await axios.put(`http://127.0.0.1:8000/Api/v1/Employee/${obj.id}/`,obj)
            setRef(ref+1)
        } else {            
            await axios.post('http://127.0.0.1:8000/Api/v1/Employee/',obj)
            setRef(ref+1)
        }
        } else {
            alert("Only Admin Can able to Add & Edit Employee Details")
        }
        setRef(ref+1)
        setObj({Name:'',Position:'',City:'',Salary:'',Mob:'',Email:''})
    }

    //Input Function 
    function Input(e)
    {
        const {name,value}=e.target 
        setObj({...obj,[name]:value})
    }

    //LoadEmployee Function
    async function LoadEmployee()
    {
        let {data}=await axios.get('http://127.0.0.1:8000/Api/v1/Employee/')
        setEmployee(data)
    }

    //Localstorage for employee
    localStorage.setItem("Employee",JSON.stringify(employee))

    //useEffect for handle loademployee
    useEffect(()=>{
        LoadEmployee()
    },[ref])

    //Delete Function
    async function Delete(id)
    {
        console.log(User)
        if (User=='admin') {
        await axios.delete(`http://127.0.0.1:8000/Api/v1/Employee/${id}/`)
        LoadEmployee()
        } else {
            alert("Only Admin Can able to Delete Employee !...")    
        }
    }

    //Edit Function
    function Edit(obj)
    {
        setObj(obj)
    }

    //View Profile Function
    function View(id)
    {
        Navigate('/Profile/'+id)
    }

    return (
        <>   
            <center>
                <h2 style={{backgroundColor:'cornflowerblue',color:'black'}}>Employee Dashboard</h2>
                <hr />
                <table border={1} style={{borderCollapse:'collapse',textAlign:'center'}}>
                    <thead>
                        <tr>
                            <th>Employee Name</th>
                            <th>Employee Position</th>
                            <th>Employee City</th>
                            <th>Employee Salary</th>
                            <th>Employee Mobile No</th>
                            <th>Employee Email</th>
                            <th>Employee Joining Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            employee.map((e)=>
                            <tr key={e.id}>
                                <td>{e.Name}</td>
                                <td>{e.Position}</td>
                                <td>{e.City}</td>
                                <td>{e.Salary}</td>
                                <td>{e.Mob}</td>
                                <td>{e.Email}</td>
                                <td>{e.Join_Date}</td>
                                <td>
                                    <button onClick={()=>Delete(e.id)}>Delete</button> {"  "}
                                    <button onClick={()=>Edit(e)}>Edit</button> {"  "}
                                    <button onClick={()=>View(e.id)}>View Profile</button>
                                </td>
                            </tr>
                            )
                        }
                    </tbody>
                </table>
                <hr />
                <h2 style={{backgroundColor:'cornflowerblue',color:'black'}}>Add Employee</h2>
                <hr />
                <form onSubmit={Form}>
                    <label htmlFor="Name">Employee Name</label>
                    <br />
                    <br />
                    <input type="text" name='Name' onChange={Input} value={obj.Name} placeholder='Employee Name' required />
                    <br />
                    <br />
                    <label htmlFor="Position">Employee Position</label>
                    <br />
                    <br />
                    <input type="text" name='Position' onChange={Input} value={obj.Position} placeholder='Employee Position' required />
                    <br />
                    <br />
                    <label htmlFor="City">Employee City</label>
                    <br />
                    <br />
                    <input type="text" name='City' onChange={Input} value={obj.City} placeholder='Employee City' required />
                    <br />
                    <br />
                    <label htmlFor="Salary">Employee Salary</label>
                    <br />
                    <br />
                    <input type="number" name='Salary' onChange={Input} value={obj.Salary} placeholder='Employee Salary' required  />
                    <br />
                    <br />
                    <label htmlFor="Mob">Mobile No</label>
                    <br />
                    <br />
                    <input type="tel" name='Mob' onChange={Input} value={obj.Mob} placeholder='Employee Mobile No' required />
                    <br />
                    <br />
                    <label htmlFor="Email">Email</label>
                    <br />
                    <br />
                    <input type="email" name='Email' onChange={Input} value={obj.Email} placeholder='Employee Email' required />
                    <br />
                    <br />
                    <button type='submit'>Submit</button>
                </form>
                <hr />
            </center>
        </>
    )
}

export default Dashboard