import { useState, useEffect } from "react"
import axios from 'axios'

function App() {

    const [data, setData] = useState([])
    const [employee, setEmployee] = useState({ id: "", name: "", department: "", salary: "" })


//--------------------------------------------------------------------------------------------------------------------------------------------------
    // Read

    const FetchData = async () => {
        try {
            const result = await axios.get('http://localhost:3000/employees')
            setData(result.data)
        }
        catch (err) {
            console.log("Error Occurred..", err)
        }
    }


//--------------------------------------------------------------------------------------------------------------------------------------------------
    // Create

    const AddEmployee = async () => {
        try {
            const newEmployee = { ...employee, id: employee.id, name: employee.name, department: employee.department, salary: employee.salary }
            await axios.post('http://localhost:3000/employees', newEmployee)
            console.log("Employee added successfully")
            FetchData()
        }
        catch (err) {
            console.log("Error Adding Employee", err)
        }
    }


//--------------------------------------------------------------------------------------------------------------------------------------------------
    // Edit Employee

    const EditEmployee = (val) => {
        setEmployee({
            id: val.id,
            name: val.name,
            department: val.department,
            salary: val.salary
        })
    }


//--------------------------------------------------------------------------------------------------------------------------------------------------
    // Update

    const UpdateEmployee = async () => {
        try {
            const UpdatedEmployee = { ...employee, id: employee.id, name: employee.name, department: employee.department, salary: employee.salary }
            await axios.put(`http://localhost:3000/employees/${employee.id}`, UpdatedEmployee)
            console.log("Employee Updated Successfully")
            FetchData()
        }
        catch (err) {
            console.log(err, "Error Occured")
        }

    }

    useEffect(() => {
        FetchData()
    }, [])



    return (
        <>
            {/* Create */}
            <h1>Add New Employee</h1>
            <input type="number" placeholder="id" value={employee.id} onChange={(e) => setEmployee({ ...employee, id: e.target.value })} />
            <input type="text" placeholder="name" value={employee.name} onChange={(e) => setEmployee({ ...employee, name: e.target.value })} />
            <input type="text" placeholder="department" value={employee.department} onChange={(e) => setEmployee({ ...employee, department: e.target.value })} />
            <input type="number" placeholder="salary" value={employee.salary} onChange={(e) => setEmployee({ ...employee, salary: e.target.value })} />

            <button onClick={AddEmployee}>Add New Employee</button>

            <button onClick={UpdateEmployee}>Update Employee</button>


            {/* Read */}
            <h1>Employee Details</h1>

            {
                data.map((val) => (
                    <div key={val.id}>
                        <h3>ID: {val.id}</h3>
                        <p>Name: {val.name}</p>
                        <p>Department: {val.department}</p>
                        <p>Salary: {val.salary}</p>
                        <hr />

                        <button onClick={() => EditEmployee(val)}>Edit Employee Data</button>

                    </div>
                ))
            }
        </>
    )
}

export default App
