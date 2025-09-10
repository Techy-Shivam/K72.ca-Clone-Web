import React from 'react'
import bg from '../../assets/bg.mp4'
const Video = () => {
  return (
    <div className='h-full w-full'>
      <video className='h-full w-full object-cover' autoPlay loop muted src={bg}></video>
    </div>
  )
}

export default Video