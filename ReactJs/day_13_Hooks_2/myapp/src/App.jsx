import { useState ,useEffect } from 'react'
import './App.css'


function App() {


    // function for update count
    const UpdateCount=()=>{
      setCount(count+1)
    }

    // function for update name
    const UpdateName=()=>{
      setName("Prathmesh")
    }

//-------------------------------------------------------------
  // useState Hook
  // const[initialState,setState]=useState(initialState_DATA)
  const[count,setCount]=useState(1)
  const[name,setName]=useState("Pratik")

//---------------------------------------------------------------
  // useEffect Hook
  useEffect(()=>{
        alert()
      },[count,name])


  return (
    <>
      <h1>useState</h1>

      <h1>Initial Count:{count}</h1>
      <h1>Initial Name:{name}</h1>

      <button onClick={()=>UpdateCount()}>Update Count</button>
      <button onClick={()=>UpdateName()}>Update Name</button>


      

    </>
  )
}

export default App
