import React from 'react'

const Button = (props) => {
  return (
    <button className="bg-[tomato] px-2 rounded-lg font-bold">{props.title}</button>
  )
}

export default Button