import React from 'react'

const Body = ({pic}) => {
  return (
    <div className="h-[50%] flex items-center justify-center w-full">
      <img className='h-52' src={pic} alt="" />
    </div>
  )
}

export default Body