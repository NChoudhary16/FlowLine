import React from 'react'
import NavBar from './Components/NavBar/NavBar'
import Hero from './Components/Pages/Hero'
import Features from './Components/Pages/Features'
import Testimonials from './Components/Pages/Testimonials'
import Pricing from './Components/Pages/Pricing'
import Wrapper from './Components/Pages/Wrapper'
import { Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <div className='w-full min-h-screen bg-[#F8F3FB] text-black'>
      <NavBar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/features" element={<Features />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="*" element={<Hero />} />
      </Routes>
      <Wrapper />
    </div>
  )
}

export default App;