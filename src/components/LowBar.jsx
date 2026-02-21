import React from 'react'
import {Wind, Eye, Sun} from 'lucide-react'
const LowBar = (props) => {
  return (
    <div className='h-[20vh] w-full flex items-start p-5 justify-center gap-32'>
        <div>
          <Sun size={35} />
          <div>
            <h3>Sunrise</h3>
            <h2>{props.sunrise}</h2>
          </div>
        </div>
        <div>
          <Eye size={35} />
          <div>
            <h3>Visibility</h3>
            <h2>{props.visibility}Km</h2>
          </div>
        </div>
        <div>
          <Wind size={35} />
          <div>
            <h3>Wind Speed</h3>
            <h2>{props.wind}m/s</h2>
          </div>
        </div>
      </div>
  )
}

export default LowBar