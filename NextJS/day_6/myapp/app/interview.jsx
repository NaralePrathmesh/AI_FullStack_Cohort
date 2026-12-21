import React, { useEffect } from "react";
import { useState } from "react";

const data=[count,setCount]=useState([0])

const increaseCount=()=>{
    setCount=count+1
}

// useEffect=({

// },[])


<button onClick={()=>increaseCount}></button>



return(
    <>

    data.map((val)=>{
        <h1>{val.id}</h1>
    })
    </>
)