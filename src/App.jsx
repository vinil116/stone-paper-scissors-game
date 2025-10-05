import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import About from './pages/About'
import Rules from './pages/Rules'

import './App.css'

function App() {

  return (
    <>
    <Header/>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path='/rules' element={<Rules/>}/>
        <Route path="/about" element={<About />} />
      </Routes>
    <Footer/>
      
    </>
  )
}

export default App
