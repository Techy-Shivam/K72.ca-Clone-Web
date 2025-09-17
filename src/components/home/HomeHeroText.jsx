import React from 'react'
import Video from './Video'

const HomeHeroText = () => {
  return (
    <div className='uppercase font-[Lfont] pt-5 text-center'>
        <div className='text-[9.6vw] leading-[8.5vw] flex items-center justify-center'>The spark for</div>
        <div className='text-[9.6vw] leading-[8.5vw] flex items-start justify-center'>all <div className='h-[6.5vw] rounded-full overflow-hidden w-[15vw]'><Video/></div>things</div>
        <div className='text-[9.6vw] leading-[8.5vw] flex items-center justify-center'>creative</div> 
    </div>
  )
}

export default HomeHeroText