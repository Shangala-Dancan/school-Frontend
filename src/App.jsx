import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Landingpage from './components/Landingpage';
import 'bootstrap-icons/font/bootstrap-icons.css'
import About from './components/About';
import Navbar from './components/Navbar';

function App() {

  return (
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Landingpage/>}/>
        <Route path="/about" element={<About/>}/>
      </Routes>
      </BrowserRouter>
    
  )
}

export default App
