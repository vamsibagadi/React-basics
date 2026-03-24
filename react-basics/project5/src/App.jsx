import React from 'react'
import Card from './component/Card'

const App = () => {
  return (
   <div className='parent'>
      <Card user='aman' age={18} img='https://plus.unsplash.com/premium_photo-1673697239936-c2599b0b0498?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
      <Card user='karthik' age={20} img='https://plus.unsplash.com/premium_photo-1673697239936-c2599b0b0498?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
      <Card user='charan' age={28} img='https://plus.unsplash.com/premium_photo-1673697239936-c2599b0b0498?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
   
   </div>
  )
}

export default App