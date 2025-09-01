import React from 'react'
import Header from './Components/Header'
import Home from './Pages/Home'
import Footer from './Components/Footer'
import About from './Pages/About'
import { Route, Routes } from 'react-router-dom'
import Brand from './Pages/Brand'

function App() {
  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
     <Route path='/brand' element={<Brand/>} />    
      
    </Routes>
    
    <Footer/>
    



    </>
      
    
  )
}

export default App
