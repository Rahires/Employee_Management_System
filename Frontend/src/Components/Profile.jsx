import React from 'react'
import Logout from './Logout'
import { useNavigate, useParams } from 'react-router-dom'

const Profile = () => {

  //State for id 
  let {id}=useParams()

  //State for Employee
  let Employee=JSON.parse(localStorage.getItem("Employee"))

  let EmployeeFound=Employee.find((e)=>e.id==id)

  //State for Navigate
  let Navigate=useNavigate()

  return (
    <>
    <center>
      <hr />
      <h2 style={{backgroundColor:'cornflowerblue',color:'black'}}>Welcome To Employee Profile !...</h2>
      <hr />
      <h3>
        Employee ID :{id}
        <br />
        Employee Name :{EmployeeFound.Name}
        <br />
        Employee Position :{EmployeeFound.Position}
        <br />
        Employee City :{EmployeeFound.City}
        <br />
        Employee Salary :{EmployeeFound.Salary}
        <br />
        Employee Email :{EmployeeFound.Email}
        <br />
        Employee Mobile No :{EmployeeFound.Mob}
      </h3>
      <hr />
      <button onClick={()=>Navigate('/Dashboard')}>Back To Dashboard</button>
      <hr />
    </center>
    </>
  )
}

export default Profile