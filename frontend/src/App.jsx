import React from 'react'
import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import Login from './Pages/Login.jsx'
import Signup from './Pages/Signup.jsx'

const App = () => {
  return (
    <div>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path='/login' element={<Login/>}  />
          <Route path='/signup' element={<Signup/>}  />
           <Route path='/home' element={<Home/>}  />


        </Routes>
    </div>
  )
}

export default App
