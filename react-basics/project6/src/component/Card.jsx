import React from 'react'

function Card({name,role}) {
  return (
    <div>
        <h4>{name}</h4>
        <p>{role}</p>
    </div>
  )
}

export default Card