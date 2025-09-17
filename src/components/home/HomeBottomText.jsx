import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='font-[Lfont2] flex items-center justify-center gap-2'>
      <Link className='text-[7vw] border-3 border-white uppercase rounded-full px-8 pt-2 leading-[7vw] hover:text-[#d3fd50] hover:border-[#d3fd50]' to='/projects'>Work</Link>
      <Link className='text-[7vw] border-3 border-white uppercase rounded-full px-8 pt-2 leading-[7vw] hover:text-[#d3fd50] hover:border-[#d3fd50]' to='/agence'>Agency</Link>
    </div>
  ) 
}

export default HomeBottomText