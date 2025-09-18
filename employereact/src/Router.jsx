import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Add from './pages/Add'
import View from './pages/View'
import Home from './pages/Home'

const Router = () => {
  return (
    <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/add' element={<Add/>} />
        <Route path='/view' element={<View/>} />
    </Routes>
  )
}

export default Router
