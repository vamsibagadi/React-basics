import React from 'react'
import Card from './component/Card'

function App() {
  const users=[
    {id:1,name:"prasanth",role:"admin"},
    {id:2,name:"kesava",role:"student"},
    {id:3,name:"naresh",role:"Trainer"}
  ]
  return (
    <div>
      <h2>Users List</h2>
      {users.map((user)=>(
        <Card  key={user.id} name={user.name} role={user.role} />
      ))}
    </div>
  )
}

export default App