import React, { useState } from 'react'

const App = () => {

  const[fullname,setFullname]=useState("")
  const[age,setage]=useState(1)

 const submitHandler=(e)=>{
  e.preventDefault();
  const newuser={fullname,age};
  console.log(newuser)
 }
  return (
   
    <div>
      <form onSubmit={submitHandler}>
      <h1>Registration Form</h1>

      <input type="text" onChange={(e)=>setFullname(e.target.value)} value={fullname} placeholder="Full Name"/>

      <input type="number" onChange={(e)=>setage(e.target.value)} value={age} placeholder="age"/>

      <button>submit</button>

      </form>
    </div>

  )
}

export default App