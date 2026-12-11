
import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Logout from './Logout'

const Profile = () => {

    // Get ID
    let { id } = useParams()

    // Get Employee
    let Employee = JSON.parse(localStorage.getItem("Employee")) || []

    // Find Employee
    let EmployeeFound = Employee.find((e) => e.id == id)

    // Navigate
    let Navigate = useNavigate()

    return (
        <>
            <center>
                <button onClick={() => Navigate('/Dashboard')}>
                    Back To Dashboard
                </button>
            </center>
            <hr />
            <center>
                {EmployeeFound ? (

                    <div className='profile-card'>

                        <h2>Employee Profile</h2>

                        <div>
                            <h3>{EmployeeFound.name}</h3>

                            <p><b>Employee ID:</b> {EmployeeFound.id}</p>

                            <p><b>Employee Name:</b> {EmployeeFound.Name}</p>

                            <p><b>Position:</b> {EmployeeFound.Position}</p>

                            <p><b>City:</b> {EmployeeFound.City}</p>

                            <p><b>Salary:</b> ₹{EmployeeFound.Salary}</p>

                            <p><b>Email:</b> {EmployeeFound.Email}</p>

                            <p><b>Mobile No:</b> {EmployeeFound.Mob}</p>

                        </div>

                    </div>

                ) : (

                    <h3>Employee Not Found!</h3>

                )}
                <hr />
                <Logout/>
                <hr />
            </center>
        </>
    )
}

export default Profile
