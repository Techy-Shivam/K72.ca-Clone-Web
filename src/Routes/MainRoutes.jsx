import React from 'react'
import { Route, Routes } from 'react-router-dom'
import  Home from '../pages/Home'
import  Agence from '../pages/Agence'
import  Projects from '../pages/Projects'
const MainRoutes = () => {
  return (
    <div className='text-white'>
        <Routes>
        <Route path='/' element={<Home/>}>Home</Route>
        <Route path='/agence' element={<Agence/>}>Home</Route>
        <Route path='/projects' element={<Projects/>}>Home</Route>
        </Routes>
    </div>
  )
}

export default MainRoutes