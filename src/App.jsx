import React, { useRef } from 'react'
import MainRoutes from './Routes/MainRoutes'
import Nav from './components/navbar/Nav'
const App = () => {

 
  
  return (
    <div className='text-white'>
      <Nav/>
      <MainRoutes/>
    </div>
  )
}

export default App