import React, { useState,useEffect } from 'react'

const App = () => {
  
//first->side effect function ->api feteching /axios 
//second->clean up function (unmount data)
//third->dependency list through comma seperated
const[count,setCount]=useState(0)
// const[total,setTotal]=useState(0)
//variation 1

// useEffect(() => {
//   alert("I will run on each render")
// })



//variation 2->that will only run on first render 

// useEffect(()=>{
// alert("I will run only on 1st render")
// },[])

//variation 3->that runs before count updated but  rendering
// useEffect(() => {
  
//   alert("I wwill run everytime when count is updated")

//  }, [count])

//variation 4->multiple dependencies 
// useEffect(() => {
  
//   alert("I wwill run everytime when count is updated and total is also updated")

//   }, [count,total])

//variation 5->adding the clean up function 

// useEffect(() => {
// alert("count is updated")

//   return () => {
//     alert("count is unmounted from UI ")
//   }
// }, [count])


function handleClick(){
  setCount(count+1)
}
  
// function handleTotal(){
//   setTotal(total+1)
// }
  return (
    <div>
      <button onClick={handleClick}>Click count</button>
      <br/>
      count is:{count}
      {/* <br/>
       <button onClick={handleTotal}>Click total</button>
      <br/>
      total is:{total} */}
    </div>
  )
}

export default App