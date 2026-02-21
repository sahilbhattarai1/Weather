import React from 'react'

const Footer = (props) => {
  return (
    <div className="footer flex items-center p-5 justify-center flex-col gap-3">
      <h1 className='text-3xl'>{props.temp} °C</h1>
      <h3 className='text-xl'>{props.weather}</h3>
    </div>
  )
}

export default Footer